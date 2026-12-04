import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  BOTANICAL_ENCYCLOPEDIA,
  type EnrichedBotanicalSpecies,
  type VisualImageAnalysisSummary,
  type VisualSearchMatch,
} from "../../../../src/data/encyclopedia/index.ts";
import {
  CLIP_MODEL_ID,
  computeClipImageEmbedding,
  dotCosine,
  loadClipCatalogIndex,
  type ClipCatalogIndex,
  type ClipSpeciesIndexEntry,
} from "./clipVisualEngine.ts";
import {
  HUE_BUCKETS,
  HUE_LABELS,
  cosineSimilarity,
  extractImageFeatureVector,
  histogramIntersection,
  type ImageFeatureVector,
} from "./visualFeatures.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
let CURATED_PIXEL_SIGNATURES: Record<string, ImageFeatureVector> = {};
try {
  const sigPath = path.resolve(__dirname, "curatedVisualSignatures.json");
  CURATED_PIXEL_SIGNATURES = JSON.parse(readFileSync(sigPath, "utf8")) as Record<string, ImageFeatureVector>;
} catch {
  CURATED_PIXEL_SIGNATURES = {};
}

// In-memory LRU-like cache for live iNaturalist thumbnail CLIP embeddings
const liveClipEmbedCache = new Map<string, number[]>();

function cacheLiveClipEmbed(url: string, vec: number[]): void {
  if (liveClipEmbedCache.has(url)) liveClipEmbedCache.delete(url);
  liveClipEmbedCache.set(url, vec);
  if (liveClipEmbedCache.size > 400) {
    const oldest = liveClipEmbedCache.keys().next().value;
    if (oldest) liveClipEmbedCache.delete(oldest);
  }
}

export function decodeBase64ImageDataUrl(dataUrl: string): { buffer: Buffer; mimeType: string } | null {
  const match = /^data:(image\/(?:png|jpeg|jpg|webp|avif));base64,([A-Za-z0-9+/=\s]+)$/i.exec(dataUrl.trim());
  if (!match) return null;
  const mimeType = match[1].toLowerCase();
  const cleanB64 = match[2].replace(/\s+/g, "");
  if (cleanB64.length > 6_200_000) return null;
  const buffer = Buffer.from(cleanB64, "base64");
  if (buffer.byteLength < 32 || buffer.byteLength > 4_500_000) return null;
  return { buffer, mimeType };
}

/**
 * Maps raw CLIP semantic cosine similarity (and minor secondary visual fit) onto a
 * calibrated 0–99% confidence percentage.
 * Note: CLIP ViT-B/32 image-to-image cosine scores typically span:
 *   0.86+ => near-identical cultivar / species specimen (90–99%)
 *   0.74–0.85 => same species / close structural twin (72–89%)
 *   0.64–0.73 => related genus or shared botanical form (54–71%)
 *   < 0.58 => weak / unrelated (< 46%)
 */
function calibrateClipScore(semanticCosine: number, secondaryColorTieBreaker = 0): number {
  let pct: number;
  if (semanticCosine >= 0.89) {
    pct = 90 + Math.min(8, ((semanticCosine - 0.89) / 0.11) * 8);
  } else if (semanticCosine >= 0.77) {
    pct = 74 + ((semanticCosine - 0.77) / 0.12) * 16;
  } else if (semanticCosine >= 0.63) {
    pct = 54 + ((semanticCosine - 0.63) / 0.14) * 20;
  } else {
    pct = Math.max(8, (semanticCosine / 0.63) * 54);
  }
  const adjusted = pct + secondaryColorTieBreaker;
  return Math.round(Math.min(98, Math.max(8, adjusted)));
}

function getRelevanceLabel(score: number): "Strong Visual Match" | "Moderate Match" | "Low Confidence" {
  if (score >= 72) return "Strong Visual Match";
  if (score >= 54) return "Moderate Match";
  return "Low Confidence";
}

function computeSecondaryVisualTieBreaker(
  spId: string,
  fv: ImageFeatureVector,
): { tieBonus: number; hasFoliageAlign: boolean } {
  const refVec = CURATED_PIXEL_SIGNATURES[spId];
  if (!refVec) return { tieBonus: 0, hasFoliageAlign: false };
  const hueSim = histogramIntersection(fv.hueWeights, refVec.hueWeights);
  const edgeSim = Math.max(0, cosineSimilarity(fv.edgeOrientations, refVec.edgeOrientations));
  const foliageDiff = Math.abs(fv.foliageRatio - refVec.foliageRatio);
  // Bounded strictly to [-2, +3] points so color NEVER overrides CLIP structural identity
  const tieBonus = (hueSim - 0.35) * 2.5 + (edgeSim - 0.8) * 3.0;
  return {
    tieBonus: Math.max(-2, Math.min(3, tieBonus)),
    hasFoliageAlign: foliageDiff < 0.22 && edgeSim > 0.9,
  };
}

function detectMorphologyCue(
  queryEmbed: number[],
  index: ClipCatalogIndex,
): { label: string; score: number } | null {
  let best: { label: string; score: number } | null = null;
  for (const m of index.morphologyPrompts) {
    const s = dotCosine(queryEmbed, m.vec);
    if (!best || s > best.score) {
      best = { label: m.label, score: s };
    }
  }
  return best;
}

function assessClipBotanicalPlausibility(
  queryEmbed: number[],
  fv: ImageFeatureVector,
  index: ClipCatalogIndex,
  topImgSim: number,
): { isBotanical: boolean; confidence: number; note: string; detectedForm?: string } {
  const posMax = Math.max(...index.botanicalGatePrompts.positive.map((p) => dotCosine(queryEmbed, p)));
  const negMax = Math.max(...index.botanicalGatePrompts.negative.map((n) => dotCosine(queryEmbed, n)));
  const margin = posMax - negMax;

  const morph = detectMorphologyCue(queryEmbed, index);
  const detectedForm = morph && morph.score >= 0.2 ? morph.label : undefined;

  // Confidence score 0..100
  const rawConf = Math.max(0, Math.min(100, Math.round((margin + 0.08) * 420 + (topImgSim - 0.5) * 45)));

  // Flat solid/blank images have nearly zero edge contrast
  if (fv.edgeContrast < 0.015 && fv.saturationAvg < 0.08) {
    return {
      isBotanical: false,
      confidence: Math.min(rawConf, 15),
      note: "This upload appears blank or lacks botanical detail. Please upload a clear photograph of a flower, leaf, or plant.",
    };
  }

  // Non-botanical subject detected by CLIP vision-text gate
  if (margin < -0.015 || posMax < 0.175 || (topImgSim < 0.54 && margin < 0.015)) {
    return {
      isBotanical: false,
      confidence: Math.min(rawConf, 32),
      note: "No confident plant or flower detected in this photograph. Upload a closer view of petals, foliage, stems, or bark for accurate botanical matching.",
    };
  }

  const formSummary = detectedForm
    ? `Identified ${detectedForm}`
    : `Identified botanical structure (${Math.round(fv.foliageRatio * 100)}% foliage)`;

  return {
    isBotanical: true,
    confidence: Math.max(55, rawConf),
    detectedForm,
    note: `${formSummary} via CLIP ViT-B/32 semantic embeddings.`,
  };
}

function scoreSpeciesWithClip(
  sp: EnrichedBotanicalSpecies,
  entry: ClipSpeciesIndexEntry,
  queryEmbed: number[],
  fv: ImageFeatureVector,
  baselineTextSim: number,
  topTextSim: number,
  detectedForm?: string,
): VisualSearchMatch & { rawImgSim: number; rawSemantic: number; textSim: number } {
  const imgScores = entry.imageEmbeds
    .map((im) => ({ ...im, sim: dotCosine(queryEmbed, im.vec) }))
    .sort((a, b) => b.sim - a.sim);

  const maxImgSim = imgScores[0]?.sim ?? 0;
  const top2Mean =
    imgScores.length >= 2 ? (imgScores[0].sim + imgScores[1].sim) * 0.5 : maxImgSim;
  const textProtoSim = dotCosine(queryEmbed, entry.textEmbed);

  // Calibrated zero-shot semantic boost rewards botanical species identity across different color morphs
  const textSpan = Math.max(0.03, topTextSim - baselineTextSim);
  const zeroShotNorm = Math.max(0, Math.min(1, (textProtoSim - baselineTextSim) / textSpan));
  const zeroShotBoost = zeroShotNorm * 0.14;

  // Semantic visual similarity: multi-image structural similarity + calibrated CLIP zero-shot identity
  const rawSemantic = maxImgSim * 0.72 + top2Mean * 0.22 + zeroShotBoost;
  const { tieBonus, hasFoliageAlign } = computeSecondaryVisualTieBreaker(sp.id, fv);
  const similarityScore = calibrateClipScore(rawSemantic, tieBonus);

  const reasons: string[] = [];
  if (maxImgSim >= 0.78) {
    reasons.push("High floral & petal structure match");
  } else if (zeroShotNorm >= 0.72) {
    reasons.push(`CLIP recognized ${sp.taxonomy.genus} floral traits`);
  } else if (maxImgSim >= 0.66) {
    reasons.push("Strong botanical form similarity");
  } else {
    reasons.push(`Semantic ${sp.category.toLowerCase()} similarity`);
  }

  if (zeroShotNorm >= 0.55 && !reasons.some((r) => r.includes(sp.taxonomy.genus))) {
    reasons.push(`Matches ${sp.taxonomy.genus} morphology`);
  }
  if (entry.imageEmbeds.length >= 2 && top2Mean >= 0.67) {
    reasons.push(`Consistent across ${entry.imageEmbeds.length} reference photos`);
  } else if (hasFoliageAlign) {
    reasons.push("Comparable leaf & edge geometry");
  } else if (detectedForm && reasons.length < 3) {
    reasons.push("Aligned floral/foliar architecture");
  }

  // Pick the specific catalog photo of this species that matched best visually
  const bestPhotoUrl = imgScores[0]?.url;
  const matchedImg =
    (bestPhotoUrl && sp.images.find((im) => im.url === bestPhotoUrl)) || sp.images[0];

  return {
    id: sp.id,
    sourceArchive: "curated",
    commonName: sp.commonName,
    scientificName: sp.scientificName,
    family: sp.taxonomy.family,
    division: sp.category,
    description: sp.description,
    similarityScore,
    relevanceLabel: getRelevanceLabel(similarityScore),
    matchedImageCount: entry.imageEmbeds.length,
    matchReasons: Array.from(new Set(reasons)).slice(0, 3),
    image: matchedImg,
    rawImgSim: maxImgSim,
    rawSemantic,
    textSim: textProtoSim,
  };
}

function buildSemanticInatQueries(
  topMatches: (VisualSearchMatch & { rawImgSim: number; textSim: number })[],
  topZeroShotGenus?: string,
  detectedForm?: string,
): string[] {
  const queries: string[] = [];
  if (topZeroShotGenus) {
    queries.push(topZeroShotGenus);
  }
  for (const m of topMatches.slice(0, 2)) {
    const genus = m.scientificName.split(" ")[0];
    if (genus && !queries.includes(genus)) {
      queries.push(genus);
    }
  }
  if (queries.length === 0 && detectedForm) {
    queries.push(detectedForm.split(" ").slice(0, 3).join(" "));
  }
  return queries.slice(0, 3);
}

async function fetchLiveInatClipMatches(
  queryEmbed: number[],
  fv: ImageFeatureVector,
  topCurated: (VisualSearchMatch & { rawImgSim: number; rawSemantic: number; textSim: number })[],
  topZeroShotGenus?: string,
  detectedForm?: string,
): Promise<VisualSearchMatch[]> {
  if (process.env.VITEST) return [];
  const searchTerms = buildSemanticInatQueries(topCurated, topZeroShotGenus, detectedForm);
  if (searchTerms.length === 0) return [];

  const seenSci = new Set(topCurated.map((m) => m.scientificName.toLowerCase()));
  const extraMatches: VisualSearchMatch[] = [];

  try {
    const responses = await Promise.all(
      searchTerms.map(async (term) => {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 2400);
        try {
          const url = `https://api.inaturalist.org/v1/taxa?taxon_id=47126&rank=species&is_active=true&locale=en&order_by=observations_count&per_page=5&q=${encodeURIComponent(term)}`;
          const res = await fetch(url, {
            headers: { "User-Agent": "EdenBotanicalLibrary/1.0" },
            signal: ctrl.signal,
          });
          if (!res.ok) return [];
          const json = (await res.json()) as {
            results?: {
              id: number;
              name: string;
              preferred_common_name?: string;
              wikipedia_summary?: string;
              default_photo?: { medium_url?: string; large_url?: string; attribution?: string; license_code?: string };
              ancestors?: { name: string; rank: string }[];
            }[];
          };
          return json.results ?? [];
        } catch {
          return [];
        } finally {
          clearTimeout(timer);
        }
      }),
    );

    const candidates = responses
      .flat()
      .filter(
        (t) =>
          t.default_photo?.medium_url &&
          !seenSci.has(t.name.toLowerCase()) &&
          (!t.preferred_common_name || !/[^\u0020-\u024F]/.test(t.preferred_common_name.trim())),
      )
      .slice(0, 6);

    await Promise.all(
      candidates.map(async (t) => {
        const thumbUrl = t.default_photo?.medium_url;
        if (!thumbUrl || seenSci.has(t.name.toLowerCase())) return;
        seenSci.add(t.name.toLowerCase());

        let refEmbed = liveClipEmbedCache.get(thumbUrl);
        if (!refEmbed) {
          try {
            const imgCtrl = new AbortController();
            const imgTimer = setTimeout(() => imgCtrl.abort(), 1800);
            const imgRes = await fetch(thumbUrl, { signal: imgCtrl.signal });
            clearTimeout(imgTimer);
            if (imgRes.ok) {
              const buf = Buffer.from(await imgRes.arrayBuffer());
              refEmbed = await computeClipImageEmbedding(buf);
              cacheLiveClipEmbed(thumbUrl, refEmbed);
            }
          } catch {
            // Skip slow image
          }
        }
        if (!refEmbed) return;

        const sim = dotCosine(queryEmbed, refEmbed);
        const sharesTopGenus =
          Boolean(topZeroShotGenus) && t.name.toLowerCase().startsWith(`${topZeroShotGenus!.toLowerCase()} `);
        const boostedSim = sharesTopGenus ? sim + 0.08 : sim;
        const score = calibrateClipScore(boostedSim);
        if (score < 56) return;

        const common = t.preferred_common_name?.trim();
        const family = t.ancestors?.find((a) => a.rank === "family")?.name ?? "Plantae";

        extraMatches.push({
          id: `inat-${t.id}`,
          sourceArchive: "inaturalist",
          commonName: common ? common.replace(/\b\w/g, (c) => c.toUpperCase()) : t.name,
          scientificName: t.name,
          family,
          division: "Illustrated Flora",
          description:
            t.wikipedia_summary?.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() ||
            `${t.name} is an illustrated species in family ${family} visually matched by CLIP embeddings.`,
          similarityScore: score,
          relevanceLabel: getRelevanceLabel(score),
          matchedImageCount: 1,
          matchReasons: [
            sim >= 0.78 ? "High CLIP visual embedding match" : "Related genus botanical structure",
            `Foliage & petal alignment (${Math.round(fv.foliageRatio * 100)}% foliage)`,
          ],
          image: {
            url: thumbUrl,
            thumbUrl,
            fullUrl: t.default_photo?.large_url || thumbUrl,
            caption: `${common || t.name} (${t.name})`,
            author: t.default_photo?.attribution || "iNaturalist contributor",
            license: t.default_photo?.license_code?.toUpperCase() || "CC",
            sourceUrl: `https://www.inaturalist.org/taxa/${t.id}`,
            sourceName: "iNaturalist",
          },
        });
      }),
    );
  } catch {
    // Non-fatal; return curated CLIP matches
  }

  return extraMatches;
}

/**
 * Fallback heuristic visual scorer only used if curatedClipEmbeddings.json is missing.
 */
function fallbackColorStructureSearch(fv: ImageFeatureVector): {
  analysis: VisualImageAnalysisSummary;
  matches: VisualSearchMatch[];
} {
  const totalColoredBuckets = HUE_BUCKETS.reduce((sum, b) => sum + fv.hueWeights[b], 0);
  const isBotanical = fv.edgeContrast >= 0.015 && totalColoredBuckets >= 0.15;
  if (!isBotanical) {
    return {
      analysis: {
        dominantColorLabel: HUE_LABELS[fv.dominantHue],
        paletteHex: fv.paletteHex,
        detectedHueFamily: fv.dominantHue,
        foliageRatio: Math.round(fv.foliageRatio * 100),
        floralAccentRatio: Math.round(fv.floralAccentRatio * 100),
        isBotanicalMatch: false,
        visualAssessment:
          "No confident botanical subject detected. Please upload a clearer photograph of a flower or plant.",
      },
      matches: [],
    };
  }

  const scored = BOTANICAL_ENCYCLOPEDIA.map((sp) => {
    const refVec = CURATED_PIXEL_SIGNATURES[sp.id];
    const sim = refVec
      ? histogramIntersection(fv.centerHues, refVec.centerHues) * 0.4 +
        Math.max(0, cosineSimilarity(fv.gridRgb, refVec.gridRgb)) * 0.35 +
        Math.max(0, cosineSimilarity(fv.edgeOrientations, refVec.edgeOrientations)) * 0.25
      : 0.45;
    const score = Math.round(Math.min(92, Math.max(25, sim * 100)));
    return {
      id: sp.id,
      sourceArchive: "curated" as const,
      commonName: sp.commonName,
      scientificName: sp.scientificName,
      family: sp.taxonomy.family,
      division: sp.category,
      description: sp.description,
      similarityScore: score,
      relevanceLabel: getRelevanceLabel(score),
      matchReasons: [`Fallback texture & ${HUE_LABELS[fv.dominantHue]} alignment`],
      image: sp.images[0],
    };
  })
    .sort((a, b) => b.similarityScore - a.similarityScore)
    .slice(0, 6);

  return {
    analysis: {
      dominantColorLabel: HUE_LABELS[fv.dominantHue],
      paletteHex: fv.paletteHex,
      detectedHueFamily: fv.dominantHue,
      foliageRatio: Math.round(fv.foliageRatio * 100),
      floralAccentRatio: Math.round(fv.floralAccentRatio * 100),
      isBotanicalMatch: true,
      visualAssessment: `Fallback visual texture match (${HUE_LABELS[fv.dominantHue]}).`,
    },
    matches: scored,
  };
}

export async function searchPlantsByImage(dataUrl: string): Promise<{
  analysis: VisualImageAnalysisSummary;
  matches: VisualSearchMatch[];
}> {
  const decoded = decodeBase64ImageDataUrl(dataUrl);
  if (!decoded) {
    throw new Error("Please upload a valid PNG, JPG, WebP, or AVIF plant image under 4.5 MB.");
  }

  const fv = await extractImageFeatureVector(decoded.buffer);
  const clipIndex = loadClipCatalogIndex();

  if (!clipIndex || Object.keys(clipIndex.species).length === 0) {
    return fallbackColorStructureSearch(fv);
  }

  // Compute semantic CLIP vision embedding for query photograph
  const queryEmbed = await computeClipImageEmbedding(decoded.buffer);

  // Pre-compute zero-shot text similarity distribution across catalog to distinguish semantic species identity cleanly
  const textScores = BOTANICAL_ENCYCLOPEDIA.map((sp) => {
    const entry = clipIndex.species[sp.id];
    return entry ? dotCosine(queryEmbed, entry.textEmbed) : 0;
  });
  const sortedTextScores = [...textScores].sort((a, b) => a - b);
  const baselineTextSim = sortedTextScores[Math.floor(sortedTextScores.length * 0.7)] ?? 0.22;
  const topTextSim = sortedTextScores[sortedTextScores.length - 1] ?? 0.28;

  let bestTextIdx = 0;
  for (let i = 1; i < textScores.length; i += 1) {
    if (textScores[i] > textScores[bestTextIdx]) bestTextIdx = i;
  }
  const topZeroShotGenus = BOTANICAL_ENCYCLOPEDIA[bestTextIdx]?.taxonomy.genus;

  // Rank all curated species across ALL their multi-image CLIP embeddings + calibrated zero-shot prototypes
  const scoredCurated = BOTANICAL_ENCYCLOPEDIA.map((sp) => {
    const entry = clipIndex.species[sp.id];
    if (!entry) {
      return {
        id: sp.id,
        sourceArchive: "curated" as const,
        commonName: sp.commonName,
        scientificName: sp.scientificName,
        family: sp.taxonomy.family,
        division: sp.category,
        description: sp.description,
        similarityScore: 10,
        relevanceLabel: "Low Confidence" as const,
        matchedImageCount: 0,
        matchReasons: ["Unindexed species"],
        image: sp.images[0],
        rawImgSim: 0,
        rawSemantic: 0,
        textSim: 0,
      };
    }
    return scoreSpeciesWithClip(sp, entry, queryEmbed, fv, baselineTextSim, topTextSim);
  }).sort((a, b) => b.similarityScore - a.similarityScore || b.rawSemantic - a.rawSemantic);

  const bestMatch = scoredCurated[0];
  const plausibility = assessClipBotanicalPlausibility(
    queryEmbed,
    fv,
    clipIndex,
    bestMatch?.rawImgSim ?? 0,
  );

  // If image does not depict a botanical subject or confidence is very low, avoid returning irrelevant plants
  if (!plausibility.isBotanical) {
    return {
      analysis: {
        dominantColorLabel: HUE_LABELS[fv.dominantHue],
        paletteHex: fv.paletteHex,
        detectedHueFamily: fv.dominantHue,
        foliageRatio: Math.round(fv.foliageRatio * 100),
        floralAccentRatio: Math.round(fv.floralAccentRatio * 100),
        isBotanicalMatch: false,
        visualAssessment: plausibility.note,
        modelId: CLIP_MODEL_ID,
        botanicalConfidence: plausibility.confidence,
      },
      matches: [],
    };
  }

  // Expand with live illustrated relatives guided by both CLIP zero-shot genus and visual image matches
  const topCurated = scoredCurated.slice(0, 9);

  const extraInat = await fetchLiveInatClipMatches(
    queryEmbed,
    fv,
    topCurated,
    topZeroShotGenus,
    plausibility.detectedForm,
  );

  const combined: VisualSearchMatch[] = [
    ...topCurated.map(({ rawImgSim: _r, rawSemantic: _rs, textSim: _ts, ...rest }) => rest),
    ...extraInat,
  ].sort((a, b) => b.similarityScore - a.similarityScore);

  const topScore = combined[0]?.similarityScore ?? 0;
  // Filter out low-relevance clutter instead of padding unrelated results
  const minThreshold = Math.max(50, topScore - 20);
  const filtered = combined
    .filter((m, idx) => (idx === 0 && m.similarityScore >= 50) || m.similarityScore >= minThreshold)
    .slice(0, 9);

  return {
    analysis: {
      dominantColorLabel: HUE_LABELS[fv.dominantHue],
      paletteHex: fv.paletteHex,
      detectedHueFamily: fv.dominantHue,
      foliageRatio: Math.round(fv.foliageRatio * 100),
      floralAccentRatio: Math.round(fv.floralAccentRatio * 100),
      isBotanicalMatch: filtered.length > 0 && topScore >= 52,
      visualAssessment: plausibility.note,
      modelId: CLIP_MODEL_ID,
      detectedForm: plausibility.detectedForm,
      botanicalConfidence: plausibility.confidence,
    },
    matches: filtered,
  };
}

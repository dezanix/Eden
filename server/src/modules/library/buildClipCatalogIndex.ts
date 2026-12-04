import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BOTANICAL_ENCYCLOPEDIA } from "../../../../src/data/encyclopedia/index.ts";
import {
  BOTANICAL_NEGATIVE_PROMPTS,
  BOTANICAL_POSITIVE_PROMPTS,
  CLIP_EMBEDDING_DIM,
  CLIP_MODEL_ID,
  MORPHOLOGY_LABELS,
  computeClipImageEmbedding,
  computeClipTextEmbeddings,
  type ClipCatalogIndex,
  type ClipSpeciesIndexEntry,
} from "./clipVisualEngine.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = path.resolve(__dirname, "curatedClipEmbeddings.json");

function isRetryableStatus(status: number): boolean {
  return status === 429 || status >= 500;
}

async function fetchImageBuffer(primaryUrl: string, fallbackUrl?: string): Promise<Buffer | null> {
  const candidates = Array.from(new Set([primaryUrl, fallbackUrl].filter(Boolean) as string[]));
  for (const target of candidates) {
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 8000);
      try {
        const res = await fetch(target, {
          headers: {
            "User-Agent": "EdenBotanicalLibrary/1.0 (https://eden.garden; botanical-indexer)",
            Accept: "image/webp,image/jpeg,image/png,image/*;q=0.8",
          },
          signal: ctrl.signal,
        });
        clearTimeout(timer);
        if (res.ok) {
          const buf = Buffer.from(await res.arrayBuffer());
          if (buf.byteLength > 256) return buf;
        }
        if (!isRetryableStatus(res.status)) break;
      } catch {
        clearTimeout(timer);
      }
      await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
    }
  }
  return null;
}

async function mapWithConcurrency<T, R>(
  items: T[],
  concurrency: number,
  worker: (item: T, idx: number) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let nextIdx = 0;
  async function runWorker() {
    while (true) {
      const idx = nextIdx++;
      if (idx >= items.length) return;
      results[idx] = await worker(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => runWorker()));
  return results;
}

async function main() {
  console.log(`Initializing CLIP model & indexing ${BOTANICAL_ENCYCLOPEDIA.length} species...`);

  // Resume from any existing partial index if present
  let existingSpecies: Record<string, ClipSpeciesIndexEntry> = {};
  if (existsSync(OUTPUT_PATH)) {
    try {
      const parsed = JSON.parse(readFileSync(OUTPUT_PATH, "utf8")) as ClipCatalogIndex;
      if (parsed.modelId === CLIP_MODEL_ID && parsed.species) {
        existingSpecies = parsed.species;
      }
    } catch {
      existingSpecies = {};
    }
  }

  // 1. Compute Botanical Gate & Morphology text embeddings
  const [posEmbeds, negEmbeds, morphEmbeds] = await Promise.all([
    computeClipTextEmbeddings(BOTANICAL_POSITIVE_PROMPTS),
    computeClipTextEmbeddings(BOTANICAL_NEGATIVE_PROMPTS),
    computeClipTextEmbeddings(MORPHOLOGY_LABELS),
  ]);

  // 2. Compute per-species clean botanical text prototypes in batches of 25
  const speciesPrompts = BOTANICAL_ENCYCLOPEDIA.map((sp) => {
    const cleanCommon = sp.commonName.replace(/\([^)]*\)/g, "").trim();
    return `a photograph of ${cleanCommon}, ${sp.scientificName}, ${sp.category.toLowerCase()} plant`;
  });
  const speciesTextEmbeds: number[][] = [];
  for (let i = 0; i < speciesPrompts.length; i += 25) {
    const batch = speciesPrompts.slice(i, i + 25);
    const embeds = await computeClipTextEmbeddings(batch);
    speciesTextEmbeds.push(...embeds);
  }

  // 3. Reuse cached image embeddings while always refreshing text prototypes
  const speciesMap: Record<string, ClipSpeciesIndexEntry> = {};
  for (let i = 0; i < BOTANICAL_ENCYCLOPEDIA.length; i += 1) {
    const sp = BOTANICAL_ENCYCLOPEDIA[i];
    const ex = existingSpecies[sp.id];
    if (ex) {
      speciesMap[sp.id] = {
        ...ex,
        textEmbed: speciesTextEmbeds[i],
      };
    }
  }
  let totalImagesIndexed = Object.values(speciesMap).reduce((s, e) => s + e.imageEmbeds.length, 0);

  const flushCheckpoint = () => {
    const catalogIndex: ClipCatalogIndex = {
      modelId: CLIP_MODEL_ID,
      dimension: CLIP_EMBEDDING_DIM,
      generatedAt: new Date().toISOString(),
      botanicalGatePrompts: {
        positive: posEmbeds,
        negative: negEmbeds,
      },
      morphologyPrompts: MORPHOLOGY_LABELS.map((label, idx) => ({
        label,
        vec: morphEmbeds[idx],
      })),
      species: speciesMap,
    };
    writeFileSync(OUTPUT_PATH, JSON.stringify(catalogIndex));
  };

  const pendingIndices = BOTANICAL_ENCYCLOPEDIA.map((_, idx) => idx).filter((idx) => {
    const sp = BOTANICAL_ENCYCLOPEDIA[idx];
    const ex = speciesMap[sp.id];
    return !ex || ex.imageEmbeds.length === 0;
  });

  console.log(
    `Remaining species to embed: ${pendingIndices.length}/${BOTANICAL_ENCYCLOPEDIA.length} (cached images: ${totalImagesIndexed})`,
  );

  for (let start = 0; start < pendingIndices.length; start += 10) {
    const chunk = pendingIndices.slice(start, start + 10);

    await mapWithConcurrency(chunk, 4, async (spIdx) => {
      const sp = BOTANICAL_ENCYCLOPEDIA[spIdx];
      // Download all available images (up to 4) for this species in parallel, then embed sequentially through ONNX
      const buffers = await Promise.all(
        sp.images.slice(0, 4).map(async (img) => {
          const primary = img.thumbUrl || img.url;
          const buf = await fetchImageBuffer(primary, img.url);
          return buf ? { url: img.url, thumbUrl: primary, buf } : null;
        }),
      );

      const imageEmbeds: { url: string; thumbUrl: string; vec: number[] }[] = [];
      for (const item of buffers) {
        if (!item) continue;
        try {
          const vec = await computeClipImageEmbedding(item.buf);
          imageEmbeds.push({ url: item.url, thumbUrl: item.thumbUrl, vec });
          totalImagesIndexed += 1;
        } catch (err) {
          console.warn(`Skipped image for ${sp.id}:`, (err as Error).message);
        }
      }

      speciesMap[sp.id] = {
        speciesId: sp.id,
        commonName: sp.commonName,
        scientificName: sp.scientificName,
        textEmbed: speciesTextEmbeds[spIdx],
        imageEmbeds,
      };
    });

    flushCheckpoint();
    const completed = Object.values(speciesMap).filter((e) => e.imageEmbeds.length > 0).length;
    console.log(
      `Progress: ${completed}/${BOTANICAL_ENCYCLOPEDIA.length} species indexed (${totalImagesIndexed} image embeddings)`,
    );
  }

  flushCheckpoint();
  const withImages = Object.values(speciesMap).filter((e) => e.imageEmbeds.length > 0).length;
  console.log(
    `Done! Saved ${withImages}/${BOTANICAL_ENCYCLOPEDIA.length} species (${totalImagesIndexed} total images) to ${OUTPUT_PATH}`,
  );
}

main().catch((err) => {
  console.error("Failed building CLIP catalog index:", err);
  process.exit(1);
});

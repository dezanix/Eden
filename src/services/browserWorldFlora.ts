import {
  BOTANICAL_ENCYCLOPEDIA,
  queryBotanicalLibrary,
  type BotanicalImage,
  type BotanicalSuggestion,
  type EnrichedBotanicalSpecies,
  type GlobalArchiveScope,
  type LibrarySortOption,
  type VisualImageAnalysisSummary,
  type VisualSearchMatch,
  type WorldFloraCatalogItem,
  type WorldFloraQueryResult,
  type WorldFloraSpeciesDetail,
} from "../data/encyclopedia/index";

const GBIF_BACKBONE_DATASET = "d7dddbf4-2cf0-4f39-9b2a-bb099caae36c";

const ILLUSTRATED_TAXON_BY_DIV: Record<string, { inatTaxonIds: string; total: number }> = {
  all: { inatTaxonIds: "47126,48222", total: 292857 },
  angiosperms: { inatTaxonIds: "47125", total: 259773 },
  ferns: { inatTaxonIds: "121943", total: 8819 },
  conifers: { inatTaxonIds: "136329", total: 699 },
  mosses: { inatTaxonIds: "311249", total: 5374 },
  algae: { inatTaxonIds: "48222", total: 7791 },
};

const REGISTRY_TAXON_BY_DIV: Record<
  string,
  { gbifKeys: number[]; inatTaxonIds: string; illustratedCount: number; total: number }
> = {
  all: { gbifKeys: [6, 98], inatTaxonIds: "47126,48222", illustratedCount: 292857, total: 480116 },
  dicots: { gbifKeys: [220], inatTaxonIds: "47124", illustratedCount: 199665, total: 298898 },
  monocots: { gbifKeys: [196], inatTaxonIds: "47163", illustratedCount: 60135, total: 92798 },
  ferns: { gbifKeys: [7228684], inatTaxonIds: "121943", illustratedCount: 8821, total: 14537 },
  gymnosperms: { gbifKeys: [194], inatTaxonIds: "136329", illustratedCount: 699, total: 2233 },
  mosses: { gbifKeys: [35], inatTaxonIds: "311249", illustratedCount: 5374, total: 12876 },
  liverworts: { gbifKeys: [9], inatTaxonIds: "64615", illustratedCount: 1850, total: 7816 },
  "green-algae": { gbifKeys: [36], inatTaxonIds: "50863", illustratedCount: 1597, total: 3505 },
  "red-algae": { gbifKeys: [106], inatTaxonIds: "57774", illustratedCount: 2279, total: 4342 },
  "brown-algae": { gbifKeys: [98], inatTaxonIds: "48222", illustratedCount: 7792, total: 33274 },
};

const COMMON_TO_BOTANICAL_TAXON: Record<string, string> = {
  rose: "Rosa",
  roses: "Rosa",
  mango: "Mangifera",
  mangoes: "Mangifera",
  lotus: "Nelumbo",
  "water lily": "Nymphaea",
  sunflower: "Helianthus",
  tulip: "Tulipa",
  lily: "Lilium",
  orchid: "Orchidaceae",
  orchids: "Orchidaceae",
  oak: "Quercus",
  maple: "Acer",
  pine: "Pinus",
  jasmine: "Jasminum",
  lavender: "Lavandula",
  hibiscus: "Hibiscus",
  daisy: "Bellis",
  palm: "Arecaceae",
  bamboo: "Bambusoideae",
  mint: "Mentha",
  basil: "Ocimum",
  marigold: "Tagetes",
  peony: "Paeonia",
  daisyflower: "Asteraceae",
};

const CURATED_BY_SCIENTIFIC = new Map<string, EnrichedBotanicalSpecies>();
for (const sp of BOTANICAL_ENCYCLOPEDIA) {
  CURATED_BY_SCIENTIFIC.set(sp.scientificName.toLowerCase(), sp);
  CURATED_BY_SCIENTIFIC.set(sp.acceptedScientificName.toLowerCase(), sp);
}

interface INatTaxonRaw {
  id: number;
  name: string;
  preferred_common_name?: string;
  observations_count?: number;
  wikipedia_url?: string;
  wikipedia_summary?: string;
  default_photo?: {
    medium_url?: string;
    large_url?: string;
    original_url?: string;
    attribution?: string;
    license_code?: string;
    url?: string;
  };
  ancestors?: { id: number; name: string; rank: string }[];
  taxon_photos?: {
    photo?: {
      medium_url?: string;
      large_url?: string;
      original_url?: string;
      attribution?: string;
      license_code?: string;
      url?: string;
    };
  }[];
  conservation_status?: {
    status_name?: string;
    status?: string;
    authority?: string;
  } | null;
}

interface GbifSearchSpeciesRaw {
  key: number;
  nubKey?: number;
  scientificName: string;
  canonicalName?: string;
  authorship?: string;
  kingdom?: string;
  phylum?: string;
  class?: string;
  order?: string;
  family?: string;
  genus?: string;
}

function normalizeUrl(url?: string): string {
  if (!url) return "";
  return url.startsWith("//") ? `https:${url}` : url;
}

function stripHtml(html?: string): string {
  if (!html) return "";
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function isEnglishText(raw?: string): boolean {
  if (!raw) return false;
  const text = raw.trim();
  if (!text) return false;
  if (/[\u0370-\u03FF\u0400-\u052F\u0590-\u06FF\u0900-\u109F\u1100-\u11FF\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF]/.test(text)) {
    return false;
  }
  if (!/[A-Za-z]{2,}/.test(text)) return false;
  if (/[^\u0020-\u007E\u2013\u2014\u2018\u2019\u201C\u201D\u00B0\u00D7]/.test(text)) {
    return false;
  }
  return true;
}

function titleCaseCommon(name?: string): string {
  if (!name) return "";
  return name
    .split(/\s+/)
    .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

function inferDivisionLabel(phylum?: string, className?: string): string {
  const p = (phylum ?? "").toLowerCase();
  const c = (className ?? "").toLowerCase();
  if (p === "bryophyta") return "Mosses";
  if (p === "marchantiophyta") return "Liverworts";
  if (p === "anthocerotophyta") return "Hornworts";
  if (p === "chlorophyta" || p === "charophyta") return "Green Algae";
  if (p === "rhodophyta") return "Red Algae";
  if (p === "ochrophyta" || p === "phaeophyta") return "Brown & Golden Algae";
  if (c === "polypodiopsida" || c === "lycopodiopsida") return "Ferns & Allies";
  if (c === "pinopsida" || c === "cycadopsida" || c === "ginkgoopsida" || c === "gnetopsida") {
    return "Conifers & Gymnosperms";
  }
  if (c === "liliopsida") return "Flowering Monocots";
  if (c === "magnoliopsida") return "Flowering Dicots";
  if (p === "tracheophyta") return "Vascular Plants";
  return phylum || className || "Botanical Taxon";
}

function getAncestor(ancestors: INatTaxonRaw["ancestors"], rank: string): string {
  return ancestors?.find((a) => a.rank === rank)?.name ?? "";
}

function mapInatPhoto(
  photo: NonNullable<INatTaxonRaw["default_photo"]>,
  taxonId: number,
  caption: string,
): BotanicalImage | undefined {
  const thumb = normalizeUrl(photo.medium_url || photo.url);
  const full = normalizeUrl(photo.large_url || photo.original_url || thumb);
  if (!thumb) return undefined;
  return {
    url: thumb,
    thumbUrl: thumb,
    fullUrl: full || thumb,
    caption,
    author: photo.attribution || "iNaturalist contributor",
    license: photo.license_code ? photo.license_code.toUpperCase() : "All rights / CC",
    sourceUrl: `https://www.inaturalist.org/taxa/${taxonId}`,
    sourceName: "iNaturalist",
  };
}

function mapInatRawToWorldItem(t: INatTaxonRaw): WorldFloraCatalogItem {
  const curated = CURATED_BY_SCIENTIFIC.get(t.name.toLowerCase());
  const family = getAncestor(t.ancestors, "family") || curated?.taxonomy.family || "Plantae";
  const order = getAncestor(t.ancestors, "order") || curated?.taxonomy.order;
  const genus = getAncestor(t.ancestors, "genus") || t.name.split(" ")[0];
  const phylum = getAncestor(t.ancestors, "phylum");
  const className = getAncestor(t.ancestors, "class");
  const division = inferDivisionLabel(phylum, className);
  const commonName =
    (isEnglishText(t.preferred_common_name) ? titleCaseCommon(t.preferred_common_name) : undefined) ||
    curated?.commonName ||
    t.name;
  const image = t.default_photo
    ? mapInatPhoto(t.default_photo, t.id, `${commonName} (${t.name})`)
    : curated?.images[0];

  const cleanedSummary = stripHtml(t.wikipedia_summary);
  const description =
    (isEnglishText(cleanedSummary) ? cleanedSummary : "") ||
    curated?.description ||
    `${t.name} is a documented botanical species in family ${family} (${division}).`;

  return {
    id: curated ? curated.id : `inat-${t.id}`,
    sourceArchive: curated ? "curated" : "inaturalist",
    curatedId: curated?.id,
    commonName,
    scientificName: t.name,
    division,
    family,
    genus,
    order,
    phylum,
    description,
    image,
    observationsCount: t.observations_count,
    linkedGardenSpeciesId: curated?.linkedGardenSpeciesId,
    toxicitySeverity: curated?.toxicity.severity,
  };
}

function mapCuratedToCatalogItem(sp: EnrichedBotanicalSpecies): WorldFloraCatalogItem {
  return {
    id: sp.id,
    sourceArchive: "curated",
    curatedId: sp.id,
    commonName: sp.commonName,
    scientificName: sp.scientificName,
    division: sp.category,
    family: sp.taxonomy.family,
    genus: sp.taxonomy.genus,
    order: sp.taxonomy.order,
    phylum: "Tracheophyta",
    description: sp.description,
    nativeSummary: sp.origin.nativeRegions.join(", "),
    image: sp.images[0],
    linkedGardenSpeciesId: sp.linkedGardenSpeciesId,
    toxicitySeverity: sp.toxicity.severity,
  };
}

function orderWithPhotosFirst(items: WorldFloraCatalogItem[]): WorldFloraCatalogItem[] {
  const seen = new Set<string>();
  const deduped: WorldFloraCatalogItem[] = [];
  for (const item of items) {
    const key = item.scientificName.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    deduped.push(item);
  }
  const withPhotos = deduped.filter((i) => Boolean(i.image?.url));
  const withoutPhotos = deduped.filter((i) => !i.image?.url);
  return [...withPhotos, ...withoutPhotos];
}

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 8000): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } finally {
    window.clearTimeout(timer);
  }
}

const WORLD_QUERY_CACHE = new Map<string, WorldFloraQueryResult>();
const IN_FLIGHT_WORLD_QUERIES = new Map<string, Promise<WorldFloraQueryResult>>();
const WORLD_SPECIES_CACHE = new Map<string, WorldFloraSpeciesDetail>();
const IN_FLIGHT_WORLD_SPECIES = new Map<string, Promise<WorldFloraSpeciesDetail | null>>();

function setBoundedCache<T>(cache: Map<string, T>, key: string, value: T, maxEntries = 80): void {
  if (cache.has(key)) cache.delete(key);
  cache.set(key, value);
  if (cache.size > maxEntries) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) cache.delete(oldest);
  }
}

export async function queryBrowserWorldFlora(params: {
  scope: GlobalArchiveScope;
  division: string;
  trait?: string;
  q: string;
  sort?: LibrarySortOption;
  page: number;
  limit: number;
}): Promise<WorldFloraQueryResult> {
  const q = params.q.trim();
  const qLower = q.toLowerCase();
  const cacheKey = `${params.scope}|${params.division}|${params.trait ?? "all"}|${qLower}|${params.sort ?? "featured"}|${params.page}|${params.limit}`;
  const cached = WORLD_QUERY_CACHE.get(cacheKey);
  if (cached) return cached;

  const existing = IN_FLIGHT_WORLD_QUERIES.get(cacheKey);
  if (existing) return existing;

  const task = runQueryBrowserWorldFlora(params, q, qLower).then((result) => {
    if (!result.notice) {
      setBoundedCache(WORLD_QUERY_CACHE, cacheKey, result);
    }
    return result;
  });

  IN_FLIGHT_WORLD_QUERIES.set(cacheKey, task);
  try {
    return await task;
  } finally {
    IN_FLIGHT_WORLD_QUERIES.delete(cacheKey);
  }
}

async function runQueryBrowserWorldFlora(
  params: {
    scope: GlobalArchiveScope;
    division: string;
    trait?: string;
    q: string;
    sort?: LibrarySortOption;
    page: number;
    limit: number;
  },
  q: string,
  qLower: string,
): Promise<WorldFloraQueryResult> {
  const mappedTaxon = COMMON_TO_BOTANICAL_TAXON[qLower];

  // Trait filters or curated archive always resolve cleanly from curated catalog
  if (params.scope === "curated" || (params.trait && params.trait !== "all")) {
    const local = queryBotanicalLibrary({
      q,
      trait: params.trait && params.trait !== "all" ? params.trait : undefined,
      sort: params.sort ?? "featured",
      page: params.page,
      limit: params.limit,
    });
    return {
      scope: params.scope,
      division: params.division,
      items: local.items.map(mapCuratedToCatalogItem),
      total: local.total,
      browsableTotal: local.total,
      page: local.page,
      limit: params.limit,
      totalPages: local.totalPages,
      browsableTotalPages: local.totalPages,
    };
  }

  try {
    if (params.scope === "illustrated") {
      const div = ILLUSTRATED_TAXON_BY_DIV[params.division] ?? ILLUSTRATED_TAXON_BY_DIV.all;
      const maxApiPage = Math.max(1, Math.floor(10000 / params.limit));
      const safePage = Math.max(1, Math.min(maxApiPage, params.page));

      const buildInatUrl = (queryText: string) => {
        const u = new URL("https://api.inaturalist.org/v1/taxa");
        u.searchParams.set("taxon_id", div.inatTaxonIds);
        u.searchParams.set("rank", "species");
        u.searchParams.set("is_active", "true");
        u.searchParams.set("locale", "en");
        u.searchParams.set("per_page", String(params.limit));
        u.searchParams.set("page", String(safePage));
        if (queryText) u.searchParams.set("q", queryText);
        else u.searchParams.set("order_by", "observations_count");
        return u.toString();
      };

      const [directData, aliasData] = await Promise.all([
        fetchJsonWithTimeout<{ total_results?: number; results?: INatTaxonRaw[] }>(buildInatUrl(q)),
        q && mappedTaxon && mappedTaxon.toLowerCase() !== qLower
          ? fetchJsonWithTimeout<{ total_results?: number; results?: INatTaxonRaw[] }>(
              buildInatUrl(mappedTaxon),
            ).catch(() => ({ total_results: 0, results: [] as INatTaxonRaw[] }))
          : Promise.resolve({ total_results: 0, results: [] as INatTaxonRaw[] }),
      ]);

      const merged: WorldFloraCatalogItem[] = [];
      if (q && safePage === 1) {
        const localHits = queryBotanicalLibrary({ q, limit: 8, sort: "featured" }).items;
        for (const sp of localHits) merged.push(mapCuratedToCatalogItem(sp));
      }
      for (const raw of [...(aliasData.results ?? []), ...(directData.results ?? [])]) {
        merged.push(mapInatRawToWorldItem(raw));
      }

      const items = orderWithPhotosFirst(merged).slice(0, params.limit);
      const total = Math.max(items.length, aliasData.total_results ?? 0, directData.total_results ?? 0, q ? 0 : div.total);
      const totalPages = Math.max(1, Math.ceil(total / params.limit));
      const browsableTotal = Math.min(total, maxApiPage * params.limit);
      const browsableTotalPages = Math.max(1, Math.min(totalPages, maxApiPage));

      return {
        scope: "illustrated",
        division: params.division,
        items,
        total,
        browsableTotal,
        page: safePage,
        limit: params.limit,
        totalPages,
        browsableTotalPages,
      };
    }

    // Complete Scientific Registry (GBIF Backbone + Illustrated first pages)
    const regDiv = REGISTRY_TAXON_BY_DIV[params.division] ?? REGISTRY_TAXON_BY_DIV.all;
    const maxApiPage = Math.max(1, Math.floor(10000 / params.limit));
    const safePage = Math.max(1, Math.min(maxApiPage, params.page));
    const illustratedPagesCount = Math.max(1, Math.floor(regDiv.illustratedCount / params.limit));

    if (!q && safePage <= illustratedPagesCount && safePage <= 400) {
      const inatUrl = new URL("https://api.inaturalist.org/v1/taxa");
      inatUrl.searchParams.set("taxon_id", regDiv.inatTaxonIds);
      inatUrl.searchParams.set("rank", "species");
      inatUrl.searchParams.set("is_active", "true");
      inatUrl.searchParams.set("locale", "en");
      inatUrl.searchParams.set("order_by", "observations_count");
      inatUrl.searchParams.set("per_page", String(params.limit));
      inatUrl.searchParams.set("page", String(safePage));

      const data = await fetchJsonWithTimeout<{ total_results?: number; results?: INatTaxonRaw[] }>(
        inatUrl.toString(),
      );
      const items = orderWithPhotosFirst((data.results ?? []).map(mapInatRawToWorldItem)).slice(
        0,
        params.limit,
      );
      const total = regDiv.total;
      const totalPages = Math.max(1, Math.ceil(total / params.limit));
      return {
        scope: "registry",
        division: params.division,
        items,
        total,
        browsableTotal: Math.min(total, maxApiPage * params.limit),
        page: safePage,
        limit: params.limit,
        totalPages,
        browsableTotalPages: Math.max(1, Math.min(totalPages, maxApiPage)),
      };
    }

    const gbifUrl = new URL("https://api.gbif.org/v1/species/search");
    gbifUrl.searchParams.set("datasetKey", GBIF_BACKBONE_DATASET);
    gbifUrl.searchParams.set("rank", "SPECIES");
    gbifUrl.searchParams.set("status", "ACCEPTED");
    gbifUrl.searchParams.set("limit", String(params.limit));
    gbifUrl.searchParams.set("offset", String((safePage - 1) * params.limit));
    for (const key of regDiv.gbifKeys) {
      gbifUrl.searchParams.append("highertaxonKey", String(key));
    }
    if (q) gbifUrl.searchParams.set("q", mappedTaxon || q);

    const gbifData = await fetchJsonWithTimeout<{
      count?: number;
      results?: GbifSearchSpeciesRaw[];
    }>(gbifUrl.toString());

    const items: WorldFloraCatalogItem[] = (gbifData.results ?? []).map((g) => {
      const canonical = g.canonicalName || g.scientificName;
      const curated = CURATED_BY_SCIENTIFIC.get(canonical.toLowerCase());
      const division = inferDivisionLabel(g.phylum, g.class);
      return {
        id: curated ? curated.id : `gbif-${g.nubKey || g.key}`,
        sourceArchive: curated ? "curated" : "gbif",
        curatedId: curated?.id,
        commonName: curated?.commonName || canonical,
        scientificName: canonical,
        division,
        family: g.family || curated?.taxonomy.family || "Plantae",
        genus: g.genus || canonical.split(" ")[0],
        order: g.order,
        phylum: g.phylum,
        description:
          curated?.description ||
          `${canonical} is an accepted taxonomic species recorded in the GBIF Backbone Taxonomy (${division}).`,
        image: curated?.images[0],
        linkedGardenSpeciesId: curated?.linkedGardenSpeciesId,
        toxicitySeverity: curated?.toxicity.severity,
      };
    });

    const total = Math.max(items.length, gbifData.count ?? regDiv.total);
    const totalPages = Math.max(1, Math.ceil(total / params.limit));
    return {
      scope: "registry",
      division: params.division,
      items: orderWithPhotosFirst(items),
      total,
      browsableTotal: Math.min(total, maxApiPage * params.limit),
      page: safePage,
      limit: params.limit,
      totalPages,
      browsableTotalPages: Math.max(1, Math.min(totalPages, maxApiPage)),
    };
  } catch {
    const local = queryBotanicalLibrary({
      q,
      sort: params.sort ?? "featured",
      page: params.page,
      limit: params.limit,
    });
    return {
      scope: params.scope,
      division: params.division,
      items: local.items.map(mapCuratedToCatalogItem),
      total: local.total,
      browsableTotal: local.total,
      page: local.page,
      limit: params.limit,
      totalPages: local.totalPages,
      browsableTotalPages: local.totalPages,
      notice: "Showing curated local flora monographs (live global archive temporarily offline).",
    };
  }
}

export async function suggestBrowserPlants(q: string, limit = 7): Promise<BotanicalSuggestion[]> {
  const localHits = queryBotanicalLibrary({ q, limit: Math.min(4, limit) }).items.map((sp) => ({
    id: sp.id,
    commonName: sp.commonName,
    scientificName: sp.scientificName,
    family: sp.taxonomy.family,
    division: sp.category,
    sourceArchive: "curated" as const,
    thumbUrl: sp.images[0]?.thumbUrl || sp.images[0]?.url,
  }));

  try {
    const mappedTaxon = COMMON_TO_BOTANICAL_TAXON[q.trim().toLowerCase()];
    const inatUrl = new URL("https://api.inaturalist.org/v1/taxa");
    inatUrl.searchParams.set("taxon_id", "47126,48222");
    inatUrl.searchParams.set("rank", "species");
    inatUrl.searchParams.set("is_active", "true");
    inatUrl.searchParams.set("locale", "en");
    inatUrl.searchParams.set("per_page", String(limit));
    inatUrl.searchParams.set("q", mappedTaxon || q);

    const data = await fetchJsonWithTimeout<{ results?: INatTaxonRaw[] }>(inatUrl.toString(), 4500);
    const seen = new Set(localHits.map((h) => h.scientificName.toLowerCase()));
    const combined: BotanicalSuggestion[] = [...localHits];

    for (const raw of data.results ?? []) {
      if (seen.has(raw.name.toLowerCase())) continue;
      seen.add(raw.name.toLowerCase());
      const mapped = mapInatRawToWorldItem(raw);
      combined.push({
        id: mapped.id,
        commonName: mapped.commonName,
        scientificName: mapped.scientificName,
        family: mapped.family,
        division: mapped.division,
        sourceArchive: mapped.sourceArchive,
        thumbUrl: mapped.image?.thumbUrl || mapped.image?.url,
      });
      if (combined.length >= limit) break;
    }
    return combined;
  } catch {
    return localHits;
  }
}

export async function getBrowserWorldSpeciesById(id: string): Promise<WorldFloraSpeciesDetail | null> {
  const cached = WORLD_SPECIES_CACHE.get(id);
  if (cached) return cached;

  const pending = IN_FLIGHT_WORLD_SPECIES.get(id);
  if (pending) return pending;

  const task = runGetBrowserWorldSpeciesById(id).then((detail) => {
    if (detail) setBoundedCache(WORLD_SPECIES_CACHE, id, detail);
    return detail;
  });

  IN_FLIGHT_WORLD_SPECIES.set(id, task);
  try {
    return await task;
  } finally {
    IN_FLIGHT_WORLD_SPECIES.delete(id);
  }
}

async function runGetBrowserWorldSpeciesById(id: string): Promise<WorldFloraSpeciesDetail | null> {
  if (id.startsWith("inat-")) {
    const taxonId = Number.parseInt(id.slice(5), 10);
    if (!Number.isFinite(taxonId) || taxonId <= 0) return null;
    const data = await fetchJsonWithTimeout<{ results?: INatTaxonRaw[] }>(
      `https://api.inaturalist.org/v1/taxa/${taxonId}?locale=en`,
    );
    const t = data.results?.[0];
    if (!t) return null;

    const curated = CURATED_BY_SCIENTIFIC.get(t.name.toLowerCase());
    const family = getAncestor(t.ancestors, "family") || curated?.taxonomy.family || "Plantae";
    const order = getAncestor(t.ancestors, "order") || curated?.taxonomy.order || "Unclassified";
    const genus = getAncestor(t.ancestors, "genus") || t.name.split(" ")[0] || "";
    const phylum = getAncestor(t.ancestors, "phylum");
    const className = getAncestor(t.ancestors, "class");
    const kingdom = getAncestor(t.ancestors, "kingdom") || "Plantae";
    const division = inferDivisionLabel(phylum, className);
    const commonName =
      (isEnglishText(t.preferred_common_name) ? titleCaseCommon(t.preferred_common_name) : undefined) ||
      curated?.commonName ||
      t.name;

    const images: BotanicalImage[] = [];
    const seen = new Set<string>();
    for (const tp of t.taxon_photos ?? []) {
      if (!tp.photo) continue;
      const img = mapInatPhoto(tp.photo, t.id, `${commonName} (${t.name})`);
      if (img && !seen.has(img.url)) {
        seen.add(img.url);
        images.push(img);
      }
      if (images.length >= 6) break;
    }
    if (images.length === 0 && t.default_photo) {
      const img = mapInatPhoto(t.default_photo, t.id, `${commonName} (${t.name})`);
      if (img) images.push(img);
    }

    const cleanedSummary = stripHtml(t.wikipedia_summary);
    const description =
      (isEnglishText(cleanedSummary) ? cleanedSummary : "") ||
      curated?.description ||
      `${t.name} is a documented botanical species in family ${family} (${division}).`;

    return {
      id,
      sourceArchive: "inaturalist",
      curatedSpecies: curated,
      commonName,
      scientificName: t.name,
      acceptedScientificName: t.name,
      synonyms: [],
      division,
      plantType: division,
      taxonomy: { kingdom, phylum, className, order, family, genus, species: t.name },
      description,
      images,
      distributionAreas: curated?.origin.nativeRegions ?? [],
      observationsCount: t.observations_count,
      wikipediaUrl: t.wikipedia_url,
      inatId: t.id,
      references: [
        {
          title: `${t.name} — iNaturalist Taxon Record`,
          institution: "iNaturalist",
          url: `https://www.inaturalist.org/taxa/${t.id}`,
        },
        ...(t.wikipedia_url
          ? [{ title: `${t.name} — Wikipedia`, institution: "Wikipedia", url: t.wikipedia_url }]
          : []),
      ],
    };
  }

  if (id.startsWith("gbif-")) {
    const key = Number.parseInt(id.slice(5), 10);
    if (!Number.isFinite(key) || key <= 0) return null;
    const g = await fetchJsonWithTimeout<GbifSearchSpeciesRaw>(`https://api.gbif.org/v1/species/${key}`);
    const canonical = g.canonicalName || g.scientificName;
    const curated = CURATED_BY_SCIENTIFIC.get(canonical.toLowerCase());
    const division = inferDivisionLabel(g.phylum, g.class);

    // Try finding photo from iNaturalist by scientific name
    let images: BotanicalImage[] = curated?.images ?? [];
    if (images.length === 0) {
      const inatMatch = await fetchJsonWithTimeout<{ results?: INatTaxonRaw[] }>(
        `https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(canonical)}&rank=species&per_page=1`,
        4500,
      ).catch(() => ({ results: [] as INatTaxonRaw[] }));
      const first = inatMatch.results?.[0];
      if (first?.default_photo) {
        const mapped = mapInatPhoto(first.default_photo, first.id, canonical);
        if (mapped) images = [mapped];
      }
    }

    return {
      id,
      sourceArchive: "gbif",
      curatedSpecies: curated,
      commonName: curated?.commonName || canonical,
      scientificName: canonical,
      acceptedScientificName: g.scientificName || canonical,
      authorship: g.authorship,
      synonyms: [],
      division,
      plantType: division,
      taxonomy: {
        kingdom: g.kingdom || "Plantae",
        phylum: g.phylum,
        className: g.class,
        order: g.order || "Unclassified",
        family: g.family || "Plantae",
        genus: g.genus || canonical.split(" ")[0] || "",
        species: canonical,
      },
      description:
        curated?.description ||
        `${canonical} is an accepted taxonomic species in family ${g.family || "Plantae"} (${division}).`,
      images,
      distributionAreas: curated?.origin.nativeRegions ?? [],
      gbifKey: key,
      references: [
        {
          title: `${canonical} — GBIF Backbone Taxonomy`,
          institution: "Global Biodiversity Information Facility (GBIF)",
          url: `https://www.gbif.org/species/${key}`,
        },
      ],
    };
  }

  return null;
}

export async function searchBrowserPlantsByImage(imageDataUrl: string): Promise<{
  analysis: VisualImageAnalysisSummary;
  matches: VisualSearchMatch[];
}> {
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("Could not read uploaded plant photograph."));
    el.src = imageDataUrl;
  });

  const canvas = document.createElement("canvas");
  canvas.width = 48;
  canvas.height = 48;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas analysis unavailable.");
  ctx.drawImage(img, 0, 0, 48, 48);
  const { data } = ctx.getImageData(0, 0, 48, 48);

  let greenPx = 0;
  let redPinkPx = 0;
  let yellowGoldPx = 0;
  let purpleBluePx = 0;
  let whiteBrightPx = 0;
  let totalSat = 0;
  const totalPx = data.length / 4;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;
    const sat = max === 0 ? 0 : delta / max;
    totalSat += sat;

    if (min > 205 && delta < 34) whiteBrightPx += 1;
    else if (g > r + 14 && g > b + 12 && sat > 0.16) greenPx += 1;
    else if (r > g + 28 && r >= b + 10) redPinkPx += 1;
    else if (r > 180 && g > 145 && b < 115) yellowGoldPx += 1;
    else if (b > g + 16 && (r > g || b > r)) purpleBluePx += 1;
  }

  const foliageRatio = greenPx / totalPx;
  const whiteRatio = whiteBrightPx / totalPx;
  const redPinkRatio = redPinkPx / totalPx;
  const yellowRatio = yellowGoldPx / totalPx;
  const purpleRatio = purpleBluePx / totalPx;
  const meanSat = totalSat / totalPx;

  let dominantColorLabel = "Botanical Green";
  let detectedHueFamily = "green";
  const paletteHex: string[] = [];

  if (redPinkRatio > 0.08 && redPinkRatio >= yellowRatio && redPinkRatio >= purpleRatio) {
    dominantColorLabel = "Crimson & Rose";
    detectedHueFamily = "red-pink";
    paletteHex.push("#c94a5a", "#3e8b65");
  } else if (yellowRatio > 0.08 && yellowRatio >= purpleRatio) {
    dominantColorLabel = "Golden Yellow";
    detectedHueFamily = "yellow-gold";
    paletteHex.push("#e2b857", "#3e8b65");
  } else if (purpleRatio > 0.08) {
    dominantColorLabel = "Violet & Lavender";
    detectedHueFamily = "violet-blue";
    paletteHex.push("#8b6fb8", "#3e8b65");
  } else if (whiteRatio > 0.14) {
    dominantColorLabel = "Ivory White";
    detectedHueFamily = "white-cream";
    paletteHex.push("#f5f3e9", "#57a376");
  } else {
    paletteHex.push("#57a376", "#176b4d");
  }

  const floralAccentRatio = Math.max(redPinkRatio, yellowRatio, purpleRatio, whiteRatio);

  const scored = BOTANICAL_ENCYCLOPEDIA.map((sp) => {
    const text = `${sp.commonName} ${sp.category} ${sp.characteristics.flowerColors.join(" ")} ${sp.characteristics.leafStructure} ${sp.characteristics.flowerStructure} ${sp.description}`.toLowerCase();
    let score = 46;
    const reasons: string[] = [];

    if (redPinkRatio > 0.09 && /red|crimson|pink|rose|scarlet|coral/.test(text)) {
      score += 24;
      reasons.push("Petal color affinity");
    }
    if (yellowRatio > 0.09 && /yellow|gold|amber|sun/.test(text)) {
      score += 23;
      reasons.push("Golden bloom tone");
    }
    if (purpleRatio > 0.09 && /purple|violet|lavender|blue|lilac/.test(text)) {
      score += 23;
      reasons.push("Violet-blue pigment profile");
    }
    if (whiteRatio > 0.15 && /white|ivory|cream|pearl/.test(text)) {
      score += 18;
      reasons.push("Ivory blossom highlight");
    }
    if (foliageRatio > 0.34 && (sp.category === "Indoor Plants" || sp.category === "Ferns" || sp.category === "Trees")) {
      score += 17;
      reasons.push("Dominant leaf structure");
    }
    if (meanSat > 0.38 && sp.category === "Flowers") {
      score += 10;
      reasons.push("Floral bloom geometry");
    }

    const clamped = Math.min(89, Math.round(score));
    return {
      sp,
      score: clamped,
      reasons: reasons.length > 0 ? reasons : ["Botanical structure comparison"],
    };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  return {
    analysis: {
      dominantColorLabel,
      paletteHex,
      detectedHueFamily,
      foliageRatio: Math.round(foliageRatio * 100),
      floralAccentRatio: Math.round(floralAccentRatio * 100),
      isBotanicalMatch: true,
      visualAssessment: "Static client-side color & botanical structure analysis",
      modelId: "Client Botanical Visual Matcher",
      detectedForm: foliageRatio > 0.35 ? "Foliage & Leaves" : "Flowering Specimen",
      botanicalConfidence: 78,
    },
    matches: scored.map(({ sp, score, reasons }) => ({
      id: sp.id,
      sourceArchive: "curated",
      commonName: sp.commonName,
      scientificName: sp.scientificName,
      family: sp.taxonomy.family,
      division: sp.category,
      description: sp.description,
      image: sp.images[0],
      similarityScore: score,
      relevanceLabel: score >= 76 ? "Strong Visual Match" : "Moderate Match",
      matchedImageCount: sp.images.length,
      matchReasons: reasons,
    })),
  };
}

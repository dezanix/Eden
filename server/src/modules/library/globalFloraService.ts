import {
  BOTANICAL_ENCYCLOPEDIA,
  queryBotanicalLibrary,
  type BotanicalCategory,
  type BotanicalImage,
  type BotanicalSuggestion,
  type EnrichedBotanicalSpecies,
  type GlobalArchiveScope,
  type LibrarySortOption,
  type WorldFloraCatalogItem,
  type WorldFloraDivision,
  type WorldFloraQueryResult,
  type WorldFloraSpeciesDetail,
} from "../../../../src/data/encyclopedia/index.ts";

const GBIF_BACKBONE_DATASET = "d7dddbf4-2cf0-4f39-9b2a-bb099caae36c";
const CACHE_TTL_MS = 5 * 60 * 1000;
const USER_AGENT = "EdenBotanicalLibrary/1.0";

const CURATED_BY_SCIENTIFIC = new Map<string, EnrichedBotanicalSpecies>();
for (const sp of BOTANICAL_ENCYCLOPEDIA) {
  CURATED_BY_SCIENTIFIC.set(sp.scientificName.toLowerCase(), sp);
  CURATED_BY_SCIENTIFIC.set(sp.acceptedScientificName.toLowerCase(), sp);
}

export const ILLUSTRATED_DIVISIONS: (WorldFloraDivision & { inatTaxonIds: string })[] = [
  { id: "all", label: "All Illustrated Flora", scientificGroup: "Plantae & Algae", count: 292857, inatTaxonIds: "47126,48222" },
  { id: "angiosperms", label: "Flowering Plants", scientificGroup: "Angiospermae", count: 259773, inatTaxonIds: "47125" },
  { id: "ferns", label: "Ferns & Allies", scientificGroup: "Polypodiopsida", count: 8819, inatTaxonIds: "121943" },
  { id: "conifers", label: "Conifers & Gymnosperms", scientificGroup: "Pinopsida", count: 699, inatTaxonIds: "136329" },
  { id: "mosses", label: "Mosses & Bryophytes", scientificGroup: "Bryophyta", count: 5374, inatTaxonIds: "311249" },
  { id: "algae", label: "Kelp & Algae", scientificGroup: "Chromista & Algae", count: 7791, inatTaxonIds: "48222" },
];

export const REGISTRY_DIVISIONS: (WorldFloraDivision & {
  gbifKeys: number[];
  inatTaxonIds: string;
  illustratedCount: number;
})[] = [
  { id: "all", label: "All Documented Flora", scientificGroup: "Plantae + Ochrophyta", count: 480116, gbifKeys: [6, 98], inatTaxonIds: "47126,48222", illustratedCount: 292857 },
  { id: "dicots", label: "Flowering Dicots", scientificGroup: "Magnoliopsida", count: 298898, gbifKeys: [220], inatTaxonIds: "47124", illustratedCount: 199665 },
  { id: "monocots", label: "Flowering Monocots", scientificGroup: "Liliopsida", count: 92798, gbifKeys: [196], inatTaxonIds: "47163", illustratedCount: 60135 },
  { id: "ferns", label: "Ferns & Allies", scientificGroup: "Polypodiopsida", count: 14537, gbifKeys: [7228684], inatTaxonIds: "121943", illustratedCount: 8821 },
  { id: "gymnosperms", label: "Conifers & Gymnosperms", scientificGroup: "Pinopsida", count: 2233, gbifKeys: [194], inatTaxonIds: "136329", illustratedCount: 699 },
  { id: "mosses", label: "Mosses", scientificGroup: "Bryophyta", count: 12876, gbifKeys: [35], inatTaxonIds: "311249", illustratedCount: 5374 },
  { id: "liverworts", label: "Liverworts", scientificGroup: "Marchantiophyta", count: 7816, gbifKeys: [9], inatTaxonIds: "64615", illustratedCount: 1850 },
  { id: "green-algae", label: "Green Algae", scientificGroup: "Chlorophyta", count: 3505, gbifKeys: [36], inatTaxonIds: "50863", illustratedCount: 1597 },
  { id: "red-algae", label: "Red Algae", scientificGroup: "Rhodophyta", count: 4342, gbifKeys: [106], inatTaxonIds: "57774", illustratedCount: 2279 },
  { id: "brown-algae", label: "Brown & Golden Algae", scientificGroup: "Ochrophyta", count: 33274, gbifKeys: [98], inatTaxonIds: "48222", illustratedCount: 7792 },
];

interface TtlEntry<T> {
  value: T;
  expiresAt: number;
}

class BoundedTtlCache<T> {
  private map = new Map<string, TtlEntry<T>>();
  constructor(private readonly maxEntries: number) {}

  get(key: string): T | undefined {
    const entry = this.map.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this.map.delete(key);
      return undefined;
    }
    this.map.delete(key);
    this.map.set(key, entry);
    return entry.value;
  }

  set(key: string, value: T, ttlMs = CACHE_TTL_MS): void {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, { value, expiresAt: Date.now() + ttlMs });
    while (this.map.size > this.maxEntries) {
      const oldest = this.map.keys().next().value;
      if (!oldest) break;
      this.map.delete(oldest);
    }
  }
}

const IMAGE_CACHE_TTL_MS = 30 * 60 * 1000;
const IMAGE_MISS_TTL_MS = 5 * 60 * 1000;

const queryCache = new BoundedTtlCache<WorldFloraQueryResult>(160);
const detailCache = new BoundedTtlCache<WorldFloraSpeciesDetail>(240);
const speciesImageCache = new BoundedTtlCache<BotanicalImage | null>(2500);
const inFlightImageLookups = new Map<string, Promise<BotanicalImage | null>>();

function stripHtml(html?: string): string {
  if (!html) return "";
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function titleCaseCommon(name?: string): string {
  if (!name) return "";
  return name
    .split(/\s+/)
    .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

export function isEnglishText(raw?: string): boolean {
  if (!raw) return false;
  const text = raw.trim();
  if (!text) return false;
  // Reject CJK, Cyrillic, Arabic, Hebrew, Devanagari, Thai, Hangul, Greek, etc.
  if (/[\u0370-\u03FF\u0400-\u052F\u0590-\u06FF\u0900-\u109F\u1100-\u11FF\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF]/.test(text)) {
    return false;
  }
  // Must contain at least two ASCII letters
  if (!/[A-Za-z]{2,}/.test(text)) return false;
  // Reject non-ASCII Latin-diacritic-heavy foreign vernaculars unless simple typographic punctuation
  if (/[^\u0020-\u007E\u2013\u2014\u2018\u2019\u201C\u201D\u00B0\u00D7]/.test(text)) {
    return false;
  }
  return true;
}

function sanitizeEnglishText(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  const cleaned = stripHtml(raw);
  return isEnglishText(cleaned) ? cleaned : fallback;
}

export function pickEnglishVernacularName(
  names: { vernacularName?: string; language?: string }[] | undefined,
): string | undefined {
  if (!names || names.length === 0) return undefined;
  for (const v of names) {
    const lang = (v.language ?? "").trim().toLowerCase();
    if (lang !== "eng" && lang !== "en") continue;
    const candidate = v.vernacularName?.trim();
    if (candidate && isEnglishText(candidate)) {
      return titleCaseCommon(candidate);
    }
  }
  return undefined;
}

function normalizeUrl(url?: string): string {
  if (!url) return "";
  return url.startsWith("//") ? `https:${url}` : url;
}

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 7000): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT },
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`Upstream HTTP ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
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

interface INatTaxonRaw {
  id: number;
  name: string;
  rank?: string;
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

function mapInatPhotoToBotanicalImage(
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

function getAncestorByRank(ancestors: INatTaxonRaw["ancestors"], rank: string): string {
  return ancestors?.find((a) => a.rank === rank)?.name ?? "";
}

const COMMON_TO_BOTANICAL_TAXON: Record<string, { taxon: string; label: string }> = {
  rose: { taxon: "Rosa", label: "rose" },
  roses: { taxon: "Rosa", label: "rose" },
  mango: { taxon: "Mangifera", label: "mango" },
  mangoes: { taxon: "Mangifera", label: "mango" },
  lotus: { taxon: "Nelumbo", label: "lotus" },
  "water lily": { taxon: "Nymphaea", label: "water lily" },
  sunflower: { taxon: "Helianthus", label: "sunflower" },
  tulip: { taxon: "Tulipa", label: "tulip" },
  lily: { taxon: "Lilium", label: "lily" },
  orchid: { taxon: "Orchidaceae", label: "orchid" },
  orchids: { taxon: "Orchidaceae", label: "orchid" },
  oak: { taxon: "Quercus", label: "oak" },
  maple: { taxon: "Acer", label: "maple" },
  pine: { taxon: "Pinus", label: "pine" },
  jasmine: { taxon: "Jasminum", label: "jasmine" },
  lavender: { taxon: "Lavandula", label: "lavender" },
  hibiscus: { taxon: "Hibiscus", label: "hibiscus" },
  daisy: { taxon: "Bellis", label: "daisy" },
  cactus: { taxon: "Cactaceae", label: "cactus" },
  cacti: { taxon: "Cactaceae", label: "cactus" },
  bamboo: { taxon: "Bambusa", label: "bamboo" },
  palm: { taxon: "Arecaceae", label: "palm" },
  fern: { taxon: "Pteridium", label: "fern" },
  ferns: { taxon: "Polypodiopsida", label: "fern" },
  banyan: { taxon: "Ficus benghalensis", label: "banyan" },
  neem: { taxon: "Azadirachta indica", label: "neem" },
  cherry: { taxon: "Prunus", label: "cherry" },
  apple: { taxon: "Malus", label: "apple" },
  banana: { taxon: "Musa", label: "banana" },
  coconut: { taxon: "Cocos nucifera", label: "coconut" },
  aloe: { taxon: "Aloe", label: "aloe" },
  marigold: { taxon: "Tagetes", label: "marigold" },
  peony: { taxon: "Paeonia", label: "peony" },
  hydrangea: { taxon: "Hydrangea", label: "hydrangea" },
  daffodil: { taxon: "Narcissus", label: "daffodil" },
  poppy: { taxon: "Papaver", label: "poppy" },
  dahlia: { taxon: "Dahlia", label: "dahlia" },
  iris: { taxon: "Iris", label: "iris" },
  mint: { taxon: "Mentha", label: "mint" },
  basil: { taxon: "Ocimum", label: "basil" },
  tea: { taxon: "Camellia sinensis", label: "tea" },
  lemon: { taxon: "Citrus limon", label: "lemon" },
  orange: { taxon: "Citrus sinensis", label: "orange" },
  guava: { taxon: "Psidium guajava", label: "guava" },
  papaya: { taxon: "Carica papaya", label: "papaya" },
  jackfruit: { taxon: "Artocarpus heterophyllus", label: "jackfruit" },
  lychee: { taxon: "Litchi chinensis", label: "lychee" },
};

function escapeRegExpStr(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasWorldWord(text: string, term: string): boolean {
  if (!text || !term) return false;
  return new RegExp(`(?:^|[^a-z0-9])${escapeRegExpStr(term)}(?:s|es)?(?:$|[^a-z0-9])`, "i").test(text);
}

function hasWorldPrefix(text: string, term: string): boolean {
  if (!text || !term) return false;
  return new RegExp(`(?:^|[^a-z0-9])${escapeRegExpStr(term)}`, "i").test(text);
}

function scoreWorldCatalogRelevance(
  item: WorldFloraCatalogItem,
  rawQuery: string,
  mappedTaxon?: string,
): number {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return 0;
  const terms = q.split(/\s+/).filter(Boolean);
  const common = item.commonName.toLowerCase();
  const sci = item.scientificName.toLowerCase();
  const genus = (item.genus || item.scientificName.split(" ")[0] || "").toLowerCase();
  const family = (item.family || "").toLowerCase();
  const mappedLower = mappedTaxon?.toLowerCase();

  let score = 0;

  // Exact botanical / English identity matches rank highest
  if (common === q || sci === q) score += 420;
  else if (mappedLower && (genus === mappedLower || family === mappedLower || sci.startsWith(`${mappedLower} `))) {
    score += 310;
  }

  if (hasWorldWord(common, q)) {
    // Boost nouns ending with the query (e.g. "French Rose", "Indian Mango", "Dog Rose")
    const endsWithTerm = new RegExp(`\\b${escapeRegExpStr(q)}(?:s|es)?(?:\\s*\\(|$)`, "i").test(common);
    score += endsWithTerm ? 240 : 185;
  } else if (hasWorldWord(sci, q) || genus === q) {
    score += 210;
  }

  for (const t of terms) {
    if (hasWorldWord(common, t)) score += 95;
    else if (t.length >= 4 && hasWorldPrefix(common, t)) {
      // Avoid ranking "Rosemary" as a top "rose" match
      if (t === "rose" && common.includes("rosemary") && !hasWorldWord(common, "rose")) score -= 60;
      else score += 28;
    }

    if (genus === t) score += 130;
    else if (hasWorldWord(sci, t)) score += 85;
    else if (t.length >= 4 && hasWorldPrefix(sci, t)) score += 35;

    if (hasWorldWord(family, t)) score += 55;
  }

  // Slight popularity boost for genuine well-known taxa without overriding identity match
  if (score > 0 && item.observationsCount) {
    score += Math.min(48, Math.round(Math.log10(item.observationsCount + 1) * 8));
  }
  if (score > 0 && item.sourceArchive === "curated") {
    score += 24;
  }

  return score;
}

function isStrictlyRelevantWorldItem(
  item: WorldFloraCatalogItem,
  rawQuery: string,
  mappedTaxon?: string,
): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const terms = q.split(/\s+/).filter(Boolean);
  const common = item.commonName.toLowerCase();
  const sci = item.scientificName.toLowerCase();
  const genus = (item.genus || item.scientificName.split(" ")[0] || "").toLowerCase();
  const family = (item.family || "").toLowerCase();
  const order = (item.order || "").toLowerCase();
  const mappedLower = mappedTaxon?.toLowerCase();

  if (mappedLower && (genus === mappedLower || family === mappedLower || sci.startsWith(`${mappedLower} `))) {
    return true;
  }

  return terms.every((t) => {
    if (t === "rose" && common.includes("rosemary") && !hasWorldWord(common, "rose") && genus !== "rosa") {
      return false;
    }
    return (
      hasWorldWord(common, t) ||
      hasWorldWord(sci, t) ||
      hasWorldWord(genus, t) ||
      hasWorldWord(family, t) ||
      hasWorldWord(order, t) ||
      (t.length >= 4 &&
        (hasWorldPrefix(common, t) ||
          hasWorldPrefix(sci, t) ||
          hasWorldPrefix(genus, t) ||
          hasWorldPrefix(family, t)))
    );
  });
}

function deduplicateAndOrderPageItems(items: WorldFloraCatalogItem[]): WorldFloraCatalogItem[] {
  const seenUrls = new Set<string>();
  const deduped = items.map((item) => {
    const imgUrl = item.image?.thumbUrl || item.image?.url;
    if (!imgUrl) return item;
    // Normalize Commons/iNat size variant key so the same photo isn't shown twice on one page
    const normalizedKey = imgUrl
      .replace(/^https?:\/\//i, "")
      .replace(/\/\d+px-/g, "/")
      .replace(/\/(medium|large|small|square)\./gi, "/photo.")
      .toLowerCase();
    if (seenUrls.has(normalizedKey)) {
      return { ...item, image: undefined };
    }
    seenUrls.add(normalizedKey);
    return item;
  });

  // Always keep species with genuine photos first and photo-less species at the end of the page
  const withPhotos = deduped.filter((i) => Boolean(i.image?.url));
  const withoutPhotos = deduped.filter((i) => !i.image?.url);
  return [...withPhotos, ...withoutPhotos];
}

function mapInatRawToWorldItem(t: INatTaxonRaw): WorldFloraCatalogItem {
  const curated = CURATED_BY_SCIENTIFIC.get(t.name.toLowerCase());
  const family = getAncestorByRank(t.ancestors, "family") || curated?.taxonomy.family || "Plantae";
  const order = getAncestorByRank(t.ancestors, "order") || curated?.taxonomy.order;
  const genus = getAncestorByRank(t.ancestors, "genus") || t.name.split(" ")[0];
  const phylum = getAncestorByRank(t.ancestors, "phylum");
  const className = getAncestorByRank(t.ancestors, "class");
  const divisionLabel = inferDivisionLabel(phylum, className);
  const engCommon = isEnglishText(t.preferred_common_name)
    ? titleCaseCommon(t.preferred_common_name)
    : undefined;
  const commonName = engCommon || curated?.commonName || t.name;
  const image = t.default_photo
    ? mapInatPhotoToBotanicalImage(t.default_photo, t.id, `${commonName} (${t.name})`)
    : curated?.images[0];

  const summaryText = sanitizeEnglishText(t.wikipedia_summary, "");

  return {
    id: curated ? curated.id : `inat-${t.id}`,
    sourceArchive: curated ? "curated" : "inaturalist",
    curatedId: curated?.id,
    commonName,
    scientificName: t.name,
    division: divisionLabel,
    family,
    genus,
    order,
    phylum,
    description:
      summaryText ||
      curated?.description ||
      `${t.name} is an accepted botanical species in family ${family} (${divisionLabel}).`,
    image,
    observationsCount: t.observations_count,
    linkedGardenSpeciesId: curated?.linkedGardenSpeciesId,
    toxicitySeverity: curated?.toxicity.severity,
  };
}

async function queryIllustratedWorldFlora(params: {
  division: string;
  q: string;
  trait?: string;
  sort?: LibrarySortOption;
  page: number;
  limit: number;
}): Promise<WorldFloraQueryResult> {
  const div = ILLUSTRATED_DIVISIONS.find((d) => d.id === params.division) ?? ILLUSTRATED_DIVISIONS[0];
  const maxApiPage = Math.max(1, Math.floor(10000 / params.limit));
  const safePage = Math.max(1, Math.min(maxApiPage, params.page));
  const qLower = params.q.trim().toLowerCase();
  const mappedTaxon = COMMON_TO_BOTANICAL_TAXON[qLower]?.taxon;

  // If a botanical trait filter is active (e.g. non-toxic, medicinal, fragrant, shade) or browsing without query, support curated trait match cleanly
  if (params.trait && params.trait !== "all") {
    return queryCuratedArchive({
      division: "All Plants",
      q: params.q,
      trait: params.trait,
      sort: params.sort ?? "featured",
      page: safePage,
      limit: params.limit,
      favoritesOnly: false,
      favoriteIds: [],
    });
  }

  const fetchLimit = params.q ? Math.max(params.limit, 28) : params.limit;
  const buildUrl = (queryText: string) => {
    const url = new URL("https://api.inaturalist.org/v1/taxa");
    url.searchParams.set("taxon_id", div.inatTaxonIds);
    url.searchParams.set("rank", "species");
    url.searchParams.set("is_active", "true");
    url.searchParams.set("locale", "en");
    url.searchParams.set("per_page", String(fetchLimit));
    url.searchParams.set("page", String(safePage));
    if (queryText) {
      url.searchParams.set("q", queryText);
    } else {
      url.searchParams.set("order_by", "observations_count");
    }
    return url.toString();
  };

  if (!params.q) {
    const data = await fetchJsonWithTimeout<{
      total_results?: number;
      results?: INatTaxonRaw[];
    }>(buildUrl(""));

    const total = data.total_results ?? 0;
    const totalPages = Math.max(1, Math.ceil(total / params.limit));
    const browsableTotal = Math.min(total, maxApiPage * params.limit);
    const browsableTotalPages = Math.max(1, Math.min(totalPages, maxApiPage));

    const mapped = (data.results ?? []).map(mapInatRawToWorldItem);
    const items = deduplicateAndOrderPageItems(mapped).slice(0, params.limit);

    return {
      scope: "illustrated",
      division: div.id,
      items,
      total,
      browsableTotal,
      page: safePage,
      limit: params.limit,
      totalPages,
      browsableTotalPages,
      notice:
        total > browsableTotal
          ? `Showing top ${browsableTotal.toLocaleString()} of ${total.toLocaleString()} illustrated species. Use search or taxonomic division tabs to explore specific families and species.`
          : undefined,
    };
  }

  // Query iNaturalist (direct + botanical genus alias when searching e.g. "rose" -> "Rosa" or "mango" -> "Mangifera")
  const [directRes, taxonRes] = await Promise.all([
    fetchJsonWithTimeout<{ total_results?: number; results?: INatTaxonRaw[] }>(buildUrl(params.q)),
    mappedTaxon && mappedTaxon.toLowerCase() !== qLower
      ? fetchJsonWithTimeout<{ total_results?: number; results?: INatTaxonRaw[] }>(buildUrl(mappedTaxon)).catch(
          () => ({ total_results: 0, results: [] }),
        )
      : Promise.resolve({ total_results: 0, results: [] as INatTaxonRaw[] }),
  ]);

  const bySci = new Map<string, WorldFloraCatalogItem>();

  // Seed page 1 with curated monographs matching the query so iconic plants (e.g. French Rose, Mango) always surface accurately
  if (safePage === 1) {
    const curatedHits = queryBotanicalLibrary({ q: params.q, limit: 12, sort: "featured" }).items;
    for (const sp of curatedHits) {
      const catMatchesDiv =
        div.id === "all" ||
        (div.id === "angiosperms" && !["Ferns", "Conifers", "Algae"].includes(sp.category)) ||
        (div.id === "ferns" && sp.category === "Ferns");
      if (!catMatchesDiv) continue;
      bySci.set(sp.scientificName.toLowerCase(), {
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
      });
    }
  }

  for (const t of [...(taxonRes.results ?? []), ...(directRes.results ?? [])]) {
    const key = t.name.toLowerCase();
    const mapped = mapInatRawToWorldItem(t);
    if (!bySci.has(key)) {
      bySci.set(key, mapped);
    } else if (mapped.observationsCount) {
      const prev = bySci.get(key)!;
      bySci.set(key, { ...prev, observationsCount: mapped.observationsCount });
    }
  }

  const allMerged = Array.from(bySci.values());
  const strictMatches = allMerged.filter((it) => isStrictlyRelevantWorldItem(it, params.q, mappedTaxon));
  const pool = strictMatches.length > 0 ? strictMatches : allMerged;

  const ranked = pool
    .map((it) => ({ it, score: scoreWorldCatalogRelevance(it, params.q, mappedTaxon) }))
    .sort((a, b) => b.score - a.score || a.it.commonName.localeCompare(b.it.commonName))
    .map((x) => x.it);

  const pageItems = deduplicateAndOrderPageItems(ranked).slice(0, params.limit);
  const rawTotal = Math.max(pageItems.length, taxonRes.total_results ?? 0, directRes.total_results ?? 0);
  const total = strictMatches.length > 0 && rawTotal > strictMatches.length && (directRes.total_results ?? 0) <= fetchLimit
    ? strictMatches.length
    : rawTotal;
  const totalPages = Math.max(1, Math.ceil(total / params.limit));
  const browsableTotal = Math.min(total, maxApiPage * params.limit);
  const browsableTotalPages = Math.max(1, Math.min(totalPages, maxApiPage));

  return {
    scope: "illustrated",
    division: div.id,
    items: pageItems,
    total,
    browsableTotal,
    page: safePage,
    limit: params.limit,
    totalPages,
    browsableTotalPages,
  };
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
  species?: string;
  vernacularNames?: { vernacularName?: string; language?: string }[];
  descriptions?: { description?: string; language?: string }[];
}

const BLOCKED_HOTLINK_IMAGE_HOSTS = new Set([
  "observation.org",
  "www.observation.org",
  "waarneming.nl",
  "www.waarneming.nl",
  "waarnemingen.be",
  "www.waarnemingen.be",
]);

const OPTIMIZABLE_CDN_HOSTS = new Set([
  "upload.wikimedia.org",
  "thumb.wikimedia.org",
  "inaturalist-open-data.s3.amazonaws.com",
  "static.inaturalist.org",
]);

const TRUSTED_OPEN_MUSEUM_HOSTS = new Set([
  "data.nhm.ac.uk",
  "caos.boldsystems.org",
  "images.ala.org.au",
  "mediaphoto.mnhn.fr",
  "sweetgum.nybg.org",
  "id.luomus.fi",
  "www.kew.org",
  "d2seqvvyy3b8p2.cloudfront.net",
  "iiif.rbge.org.uk",
]);

export function isValidCommonsPhotoTitle(title?: string): boolean {
  if (!title) return false;
  const trimmed = title.trim();
  if (!/\.(jpe?g|png|webp)$/i.test(trimmed)) return false;
  if (/\.(pdf|djvu|tiff?|svg)(\.|$)/i.test(trimmed)) return false;
  if (/(?:^|[\s_:/-])(map|distribution|range_map|icon|logo|flag_of|coat_of_arms|slide_index)(?:[\s_.-]|$)/i.test(trimmed)) {
    return false;
  }
  return true;
}

export interface GbifOccurrenceMediaRaw {
  type?: string;
  format?: string;
  identifier?: string;
  creator?: string;
  license?: string;
  rightsHolder?: string;
}

export interface GbifOccurrenceRecordRaw {
  key?: number;
  institutionCode?: string;
  collectionCode?: string;
  datasetName?: string;
  rightsHolder?: string;
  license?: string;
  references?: string;
  media?: GbifOccurrenceMediaRaw[];
}

function scoreOccurrenceImageUrl(rawUrl?: string): number {
  if (!rawUrl || rawUrl.length > 2048) return -1;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return -1;
    const host = parsed.hostname.toLowerCase();
    if (BLOCKED_HOTLINK_IMAGE_HOSTS.has(host)) return -1;
    const pathLower = parsed.pathname.toLowerCase();
    if (/\.(pdf|djvu|tiff?|svg)$/.test(pathLower)) return -1;
    if (OPTIMIZABLE_CDN_HOSTS.has(host)) return 3;
    if (TRUSTED_OPEN_MUSEUM_HOSTS.has(host)) return 2;
    return 1;
  } catch {
    return -1;
  }
}

export function pickBestGbifOccurrenceImages(
  records: GbifOccurrenceRecordRaw[],
  canonicalName: string,
  commonName: string,
  limit = 1,
): BotanicalImage[] {
  const ranked: { score: number; image: BotanicalImage }[] = [];
  const seenUrls = new Set<string>();

  for (const occ of records) {
    for (const m of occ.media ?? []) {
      const isStill = m.type === "StillImage" || (m.format ? m.format.toLowerCase().startsWith("image/") : false);
      if (!isStill || !m.identifier) continue;
      const cleanUrl = normalizeUrl(m.identifier);
      const score = scoreOccurrenceImageUrl(cleanUrl);
      if (score < 0 || seenUrls.has(cleanUrl)) continue;
      seenUrls.add(cleanUrl);

      const isOptimizable = score === 3;
      const author =
        m.rightsHolder?.trim() ||
        m.creator?.trim() ||
        occ.rightsHolder?.trim() ||
        occ.institutionCode?.trim() ||
        occ.datasetName?.trim() ||
        "GBIF Specimen Archive";

      ranked.push({
        score,
        image: {
          url: cleanUrl,
          thumbUrl: cleanUrl,
          fullUrl: cleanUrl,
          caption: `${commonName} (${canonicalName}) — GBIF Specimen Record`,
          author,
          license: m.license?.trim() || occ.license?.trim() || "CC / Open Specimen",
          sourceUrl:
            occ.references?.startsWith("https://")
              ? occ.references
              : occ.key
                ? `https://www.gbif.org/occurrence/${occ.key}`
                : `https://www.gbif.org/species/search?q=${encodeURIComponent(canonicalName)}`,
          sourceName: isOptimizable && cleanUrl.includes("inaturalist") ? "iNaturalist" : "GBIF Occurrence",
        },
      });
    }
  }

  ranked.sort((a, b) => b.score - a.score);
  return ranked.slice(0, limit).map((r) => r.image);
}

export function pickBestGbifOccurrenceImage(
  records: GbifOccurrenceRecordRaw[],
  canonicalName: string,
  commonName: string,
): BotanicalImage | null {
  return pickBestGbifOccurrenceImages(records, canonicalName, commonName, 1)[0] ?? null;
}

async function fetchInatExactImage(
  name: string,
  caption: string,
  rank: "species" | "genus",
): Promise<BotanicalImage | null> {
  try {
    const clean = name.trim();
    if (!clean) return null;
    const url = `https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(clean)}&rank=${rank}&locale=en&per_page=3`;
    const data = await fetchJsonWithTimeout<{ results?: INatTaxonRaw[] }>(url, 3200);
    const targetLower = clean.toLowerCase();
    const match = (data.results ?? []).find(
      (r) => r.name.toLowerCase() === targetLower && r.default_photo && (r.default_photo.medium_url || r.default_photo.url),
    );
    if (!match?.default_photo) return null;
    return mapInatPhotoToBotanicalImage(match.default_photo, match.id, caption) ?? null;
  } catch {
    return null;
  }
}

async function fetchWikimediaCommonsPhotos(
  queryName: string,
  caption: string,
  limit = 1,
): Promise<BotanicalImage[]> {
  try {
    const clean = queryName.replace(/×/g, "").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    const searchUrl = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
      `"${clean}"`,
    )}&srnamespace=6&srlimit=6&format=json`;
    const searchData = await fetchJsonWithTimeout<{
      query?: { search?: { title?: string }[] };
    }>(searchUrl, 3200);

    const titles = (searchData.query?.search ?? [])
      .map((s) => s.title)
      .filter((t): t is string => isValidCommonsPhotoTitle(t));
    if (titles.length === 0) return [];

    const infoUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(
      titles.slice(0, 5).join("|"),
    )}&prop=imageinfo&iiprop=url|mime|extmetadata|dimensions&iiurlwidth=640&format=json`;
    const infoData = await fetchJsonWithTimeout<{
      query?: {
        pages?: Record<
          string,
          {
            title: string;
            imageinfo?: {
              url?: string;
              thumburl?: string;
              mime?: string;
              width?: number;
              height?: number;
              descriptionurl?: string;
              extmetadata?: {
                LicenseShortName?: { value?: string };
                Artist?: { value?: string };
              };
            }[];
          }
        >;
      };
    }>(infoUrl, 3200);

    const images: BotanicalImage[] = [];
    for (const page of Object.values(infoData.query?.pages ?? {})) {
      const ii = page.imageinfo?.[0];
      if (!ii?.thumburl && !ii?.url) continue;
      if (ii.mime && !/^image\/(jpeg|png|webp)$/i.test(ii.mime)) continue;
      if ((ii.width && ii.width < 160) || (ii.height && ii.height < 120)) continue;

      const thumb = normalizeUrl(ii.thumburl || ii.url).split("?")[0];
      const full = normalizeUrl(ii.url || ii.thumburl).split("?")[0];
      if (!thumb || /\.(pdf|djvu|tiff?|svg)$/i.test(thumb)) continue;

      const meta = ii.extmetadata ?? {};
      images.push({
        url: thumb,
        thumbUrl: thumb,
        fullUrl: full || thumb,
        caption,
        author: stripHtml(meta.Artist?.value).slice(0, 80) || "Wikimedia Commons contributor",
        license: stripHtml(meta.LicenseShortName?.value) || "Open / CC",
        sourceUrl:
          ii.descriptionurl ||
          `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, "_"))}`,
        sourceName: "Wikimedia Commons",
      });
      if (images.length >= limit) break;
    }
    return images;
  } catch {
    return [];
  }
}

async function fetchGbifOccurrenceImages(
  gbifKey: number,
  canonicalName: string,
  commonName: string,
  limit = 1,
): Promise<BotanicalImage[]> {
  try {
    const url = `https://api.gbif.org/v1/occurrence/search?taxonKey=${gbifKey}&mediaType=StillImage&limit=8`;
    const data = await fetchJsonWithTimeout<{ results?: GbifOccurrenceRecordRaw[] }>(url, 3400);
    return pickBestGbifOccurrenceImages(data.results ?? [], canonicalName, commonName, limit);
  } catch {
    return [];
  }
}

async function resolveBestImageForGbifSpecies(params: {
  gbifKey: number;
  canonicalName: string;
  commonName: string;
  genus: string;
}): Promise<BotanicalImage | null> {
  const key = params.canonicalName.toLowerCase();
  const cached = speciesImageCache.get(key);
  if (cached !== undefined) return cached;

  const existing = inFlightImageLookups.get(key);
  if (existing) return existing;

  const task = (async () => {
    const caption = `${params.commonName} (${params.canonicalName})`;
    const [inatImg, commonsList, occList] = await Promise.all([
      fetchInatExactImage(params.canonicalName, caption, "species"),
      fetchWikimediaCommonsPhotos(params.canonicalName, caption, 1),
      fetchGbifOccurrenceImages(params.gbifKey, params.canonicalName, params.commonName, 1),
    ]);

    // Strictly species-specific photography only — never duplicate a shared genus image across unrelated taxa
    const directImg = inatImg ?? commonsList[0] ?? occList[0] ?? null;
    speciesImageCache.set(key, directImg, directImg ? IMAGE_CACHE_TTL_MS : IMAGE_MISS_TTL_MS);
    return directImg;
  })();

  inFlightImageLookups.set(key, task);
  try {
    return await task;
  } finally {
    inFlightImageLookups.delete(key);
  }
}

async function mapWithConcurrency<T, R>(
  items: T[],
  concurrency: number,
  fn: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let nextIdx = 0;
  const workerCount = Math.max(1, Math.min(concurrency, items.length));
  await Promise.all(
    Array.from({ length: workerCount }, async () => {
      while (nextIdx < items.length) {
        const idx = nextIdx++;
        results[idx] = await fn(items[idx], idx);
      }
    }),
  );
  return results;
}

interface WikiBatchPage {
  title: string;
  missing?: boolean;
  thumbnail?: { source?: string; width?: number; height?: number };
  original?: { source?: string };
  extract?: string;
}

async function fetchWikipediaBatchEnrichment(
  canonicalNames: string[],
): Promise<Map<string, { thumb?: string; full?: string; extract?: string; title?: string }>> {
  const result = new Map<string, { thumb?: string; full?: string; extract?: string; title?: string }>();
  const clean = Array.from(new Set(canonicalNames.map((n) => n.trim()).filter(Boolean))).slice(0, 20);
  if (clean.length === 0) return result;

  try {
    const wikiUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
      clean.join("|"),
    )}&prop=pageimages|extracts&piprop=thumbnail|original&pithumbsize=480&exintro=1&explaintext=1&exsentences=2&redirects=1&format=json`;
    const data = await fetchJsonWithTimeout<{
      query?: {
        normalized?: { from: string; to: string }[];
        redirects?: { from: string; to: string }[];
        pages?: Record<string, WikiBatchPage>;
      };
    }>(wikiUrl, 4500);

    const aliasToFinal = new Map<string, string>();
    for (const n of data.query?.normalized ?? []) {
      aliasToFinal.set(n.from.toLowerCase(), n.to.toLowerCase());
    }
    for (const r of data.query?.redirects ?? []) {
      aliasToFinal.set(r.from.toLowerCase(), r.to.toLowerCase());
    }

    const pageByTitle = new Map<string, WikiBatchPage>();
    for (const p of Object.values(data.query?.pages ?? {})) {
      if (p.missing || !p.title) continue;
      pageByTitle.set(p.title.toLowerCase(), p);
    }

    for (const originalName of clean) {
      const lower = originalName.toLowerCase();
      const step1 = aliasToFinal.get(lower) ?? lower;
      const step2 = aliasToFinal.get(step1) ?? step1;
      const page = pageByTitle.get(step2) ?? pageByTitle.get(step1) ?? pageByTitle.get(lower);
      if (page) {
        const thumb = normalizeUrl(page.thumbnail?.source);
        const full = normalizeUrl(page.original?.source || page.thumbnail?.source);
        const validThumb = thumb && !/\.(pdf|djvu|svg)(\.|$)/i.test(thumb) ? thumb : undefined;
        result.set(lower, {
          thumb: validThumb,
          full: validThumb ? full || validThumb : undefined,
          extract: page.extract?.trim(),
          title: page.title,
        });
      }
    }
  } catch {
    // Non-blocking enrichment; return partial/empty map
  }
  return result;
}

async function queryGbifRegistry(params: {
  division: string;
  q: string;
  trait?: string;
  sort?: LibrarySortOption;
  page: number;
  limit: number;
}): Promise<WorldFloraQueryResult> {
  const div = REGISTRY_DIVISIONS.find((d) => d.id === params.division) ?? REGISTRY_DIVISIONS[0];
  const maxApiPage = Math.max(1, Math.floor(99990 / params.limit));
  const safePage = Math.max(1, Math.min(maxApiPage, params.page));
  const offset = (safePage - 1) * params.limit;
  const qLower = params.q.trim().toLowerCase();
  const mappedTaxon = COMMON_TO_BOTANICAL_TAXON[qLower]?.taxon;

  if (params.trait && params.trait !== "all") {
    return queryCuratedArchive({
      division: "All Plants",
      q: params.q,
      trait: params.trait,
      sort: params.sort ?? "featured",
      page: safePage,
      limit: params.limit,
      favoritesOnly: false,
      favoriteIds: [],
    });
  }

  const divTotalPages = Math.max(1, Math.ceil(div.count / params.limit));
  const divBrowsableTotal = Math.min(div.count, maxApiPage * params.limit);
  const divBrowsablePages = Math.max(1, Math.min(divTotalPages, maxApiPage));
  const illustratedCapPages = Math.ceil(div.illustratedCount / params.limit);
  // Reserve tail pages (e.g. pages 7,500–8,332 on All Documented Flora, or after illustrated taxa end on smaller divisions) for photo-less GBIF records
  const tailPhotoLessStartPage =
    illustratedCapPages >= divBrowsablePages
      ? Math.max(2, Math.floor(divBrowsablePages * 0.9))
      : Math.max(2, illustratedCapPages + 1);

  // When browsing without a search query, front/middle pages serve photographed species only so photo-less entries appear only on the final pages
  if (!params.q && safePage < tailPhotoLessStartPage) {
    const inatMaxPage = Math.max(1, Math.floor(10000 / params.limit));
    if (safePage <= inatMaxPage) {
      try {
        const inatUrl = new URL("https://api.inaturalist.org/v1/taxa");
        inatUrl.searchParams.set("taxon_id", div.inatTaxonIds);
        inatUrl.searchParams.set("rank", "species");
        inatUrl.searchParams.set("is_active", "true");
        inatUrl.searchParams.set("locale", "en");
        inatUrl.searchParams.set("order_by", "observations_count");
        inatUrl.searchParams.set("per_page", String(params.limit));
        inatUrl.searchParams.set("page", String(safePage));
        const inatData = await fetchJsonWithTimeout<{ results?: INatTaxonRaw[] }>(inatUrl.toString(), 7000);
        const mapped = (inatData.results ?? []).map(mapInatRawToWorldItem).filter((it) => Boolean(it.image));
        const deduped = deduplicateAndOrderPageItems(mapped).slice(0, params.limit);
        if (deduped.length > 0) {
          return {
            scope: "registry",
            division: div.id,
            items: deduped,
            total: div.count,
            browsableTotal: divBrowsableTotal,
            page: safePage,
            limit: params.limit,
            totalPages: divTotalPages,
            browsableTotalPages: divBrowsablePages,
            notice: `Photographed taxa appear first across pages 1–${(tailPhotoLessStartPage - 1).toLocaleString()}. Species awaiting field photographs appear on pages ${tailPhotoLessStartPage.toLocaleString()}–${divBrowsablePages.toLocaleString()} of ${div.count.toLocaleString()} accepted taxa.`,
          };
        }
      } catch {
        // Fall through to GBIF backbone if iNaturalist is temporarily unavailable
      }
    }
  }

  const buildGbifUrl = (queryText: string, reqLimit: number, reqOffset: number) => {
    const url = new URL("https://api.gbif.org/v1/species/search");
    for (const key of div.gbifKeys) {
      url.searchParams.append("highertaxon_key", String(key));
    }
    url.searchParams.set("datasetKey", GBIF_BACKBONE_DATASET);
    url.searchParams.set("rank", "SPECIES");
    url.searchParams.set("status", "ACCEPTED");
    url.searchParams.set("limit", String(reqLimit));
    url.searchParams.set("offset", String(reqOffset));
    if (queryText) {
      url.searchParams.set("q", queryText);
    }
    return url.toString();
  };

  const isPreTailBrowse = !params.q && safePage < tailPhotoLessStartPage;
  const fetchLimit = params.q ? Math.max(params.limit, 24) : isPreTailBrowse ? Math.min(48, params.limit * 4) : params.limit;
  const [data, aliasData] = await Promise.all([
    fetchJsonWithTimeout<{ count?: number; results?: GbifSearchSpeciesRaw[] }>(
      buildGbifUrl(params.q, fetchLimit, offset),
      8000,
    ),
    params.q && mappedTaxon && mappedTaxon.toLowerCase() !== qLower
      ? fetchJsonWithTimeout<{ count?: number; results?: GbifSearchSpeciesRaw[] }>(
          buildGbifUrl(mappedTaxon, 16, offset),
          6500,
        ).catch(() => ({ count: 0, results: [] as GbifSearchSpeciesRaw[] }))
      : Promise.resolve({ count: 0, results: [] as GbifSearchSpeciesRaw[] }),
  ]);

  const rawCombined: GbifSearchSpeciesRaw[] = [];
  const seenRowKeys = new Set<number>();
  for (const r of [...(aliasData.results ?? []), ...(data.results ?? [])]) {
    if (!seenRowKeys.has(r.key)) {
      seenRowKeys.add(r.key);
      rawCombined.push(r);
    }
  }

  const total = Math.max(data.count ?? 0, aliasData.count ?? 0);
  const totalPages = Math.max(1, Math.ceil(total / params.limit));
  const browsableTotal = Math.min(total, maxApiPage * params.limit);
  const browsableTotalPages = Math.max(1, Math.min(totalPages, maxApiPage));

  const wikiMap = await fetchWikipediaBatchEnrichment(
    rawCombined.map((r) => r.canonicalName || r.species || r.scientificName),
  );

  let baseItems: WorldFloraCatalogItem[] = rawCombined.map((r) => {
    const canonical = r.canonicalName || r.species || r.scientificName;
    const curated = CURATED_BY_SCIENTIFIC.get(canonical.toLowerCase());
    const engVern = pickEnglishVernacularName(r.vernacularNames);
    const wiki = wikiMap.get(canonical.toLowerCase());
    const divisionLabel = inferDivisionLabel(r.phylum, r.class);
    const commonName = engVern || curated?.commonName || canonical;

    let image: BotanicalImage | undefined = curated?.images[0];
    if (!image && wiki?.thumb) {
      image = {
        url: wiki.thumb,
        thumbUrl: wiki.thumb,
        fullUrl: wiki.full || wiki.thumb,
        caption: `${commonName} (${canonical})`,
        author: "Wikipedia / Wikimedia Commons",
        license: "Open / CC-BY-SA",
        sourceUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent((wiki.title || canonical).replace(/ /g, "_"))}`,
        sourceName: "Wikimedia Commons",
      };
    }

    const gbifDesc = r.descriptions?.find(
      (d) => (!d.language || d.language === "eng" || d.language === "en") && isEnglishText(d.description),
    )?.description;

    return {
      id: curated ? curated.id : `gbif-${r.key}`,
      sourceArchive: curated ? "curated" : "gbif",
      curatedId: curated?.id,
      commonName,
      scientificName: canonical,
      authorship: r.authorship,
      division: divisionLabel,
      family: r.family || curated?.taxonomy.family || r.phylum || "Plantae",
      genus: r.genus || canonical.split(" ")[0],
      order: r.order,
      phylum: r.phylum,
      description:
        sanitizeEnglishText(wiki?.extract, "") ||
        sanitizeEnglishText(gbifDesc, "") ||
        curated?.description ||
        `Accepted taxonomic species in ${r.family ? `family ${r.family}` : divisionLabel}${r.authorship ? `, described by ${r.authorship}` : ""}.`,
      image,
      linkedGardenSpeciesId: curated?.linkedGardenSpeciesId,
      toxicitySeverity: curated?.toxicity.severity,
    };
  });

  if (params.q) {
    // Inject curated matching species on page 1 so iconic cultivated taxa lead search results
    if (safePage === 1) {
      const existingSci = new Set(baseItems.map((i) => i.scientificName.toLowerCase()));
      const curatedHits = queryBotanicalLibrary({ q: params.q, limit: 8, sort: "featured" }).items;
      for (const sp of curatedHits) {
        if (!existingSci.has(sp.scientificName.toLowerCase())) {
          existingSci.add(sp.scientificName.toLowerCase());
          baseItems.unshift({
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
          });
        }
      }
    }

    const strict = baseItems.filter((it) => isStrictlyRelevantWorldItem(it, params.q, mappedTaxon));
    const pool = strict.length > 0 ? strict : baseItems;
    baseItems = pool
      .map((it) => ({ it, score: scoreWorldCatalogRelevance(it, params.q, mappedTaxon) }))
      .sort((a, b) => b.score - a.score || a.it.commonName.localeCompare(b.it.commonName))
      .map((x) => x.it)
      .slice(0, params.limit);
  } else {
    baseItems = baseItems.slice(0, params.limit);
  }

  // Enrich any species missing a photo using species-exact iNaturalist, Wikimedia Commons, or GBIF Occurrence media (never duplicate genus fallbacks)
  const rowBySci = new Map<string, GbifSearchSpeciesRaw>(
    rawCombined.map((r) => [(r.canonicalName || r.species || r.scientificName).toLowerCase(), r]),
  );
  const missingEntries = baseItems
    .map((item, idx) => ({ item, idx, row: rowBySci.get(item.scientificName.toLowerCase()) }))
    .filter((entry): entry is { item: WorldFloraCatalogItem; idx: number; row: GbifSearchSpeciesRaw } =>
      !entry.item.image && Boolean(entry.row),
    );

  if (missingEntries.length > 0) {
    const resolvedImages = await mapWithConcurrency(missingEntries, 6, async ({ item, row }) =>
      resolveBestImageForGbifSpecies({
        gbifKey: row.key,
        canonicalName: item.scientificName,
        commonName: item.commonName,
        genus: item.genus || item.scientificName.split(" ")[0] || "",
      }),
    );
    missingEntries.forEach(({ idx }, rIdx) => {
      const resolved = resolvedImages[rIdx];
      if (resolved) {
        baseItems[idx] = { ...baseItems[idx], image: resolved };
      }
    });
  }

  let orderedItems = deduplicateAndOrderPageItems(baseItems);
  if (isPreTailBrowse) {
    const photographedOnly = orderedItems.filter((it) => Boolean(it.image));
    if (photographedOnly.length > 0) {
      orderedItems = photographedOnly.slice(0, params.limit);
    }
  } else {
    orderedItems = orderedItems.slice(0, params.limit);
  }

  return {
    scope: "registry",
    division: div.id,
    items: orderedItems,
    total,
    browsableTotal,
    page: safePage,
    limit: params.limit,
    totalPages,
    browsableTotalPages,
    notice:
      !params.q && safePage >= tailPhotoLessStartPage
        ? `Tail Registry Pages (${tailPhotoLessStartPage.toLocaleString()}–${browsableTotalPages.toLocaleString()}): displaying accepted GBIF taxonomic records awaiting field photographs.`
        : total > browsableTotal
          ? `Showing ${browsableTotal.toLocaleString()} paginated records out of ${total.toLocaleString()} accepted taxa. Photographed species appear first; photo-less records appear on pages ${tailPhotoLessStartPage.toLocaleString()}–${browsableTotalPages.toLocaleString()}.`
          : undefined,
  };
}

function queryCuratedArchive(params: {
  division: string;
  q: string;
  trait?: string;
  sort: LibrarySortOption;
  page: number;
  limit: number;
  favoritesOnly: boolean;
  favoriteIds: string[];
}): WorldFloraQueryResult {
  const category =
    !params.division || params.division.toLowerCase() === "all" ? "All Plants" : params.division;
  const res = queryBotanicalLibrary({
    q: params.q,
    category,
    trait: params.trait,
    sort: params.sort,
    page: params.page,
    limit: params.limit,
    favoritesOnly: params.favoritesOnly,
    favoriteIds: params.favoriteIds,
  });

  return {
    scope: "curated",
    division: category,
    items: res.items.map((sp) => ({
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
    })),
    total: res.total,
    browsableTotal: res.total,
    page: res.page,
    limit: res.limit,
    totalPages: res.totalPages,
    browsableTotalPages: res.totalPages,
  };
}

export async function queryWorldFlora(params: {
  scope: GlobalArchiveScope;
  division: string;
  q: string;
  trait?: string;
  sort: LibrarySortOption;
  page: number;
  limit: number;
  favoritesOnly?: boolean;
  favoriteIds?: string[];
}): Promise<WorldFloraQueryResult> {
  const cleanQ = params.q.trim().slice(0, 120);
  const safeLimit = Math.max(1, Math.min(24, params.limit || 12));
  const safePage = Math.max(1, params.page || 1);

  if (params.scope === "curated") {
    return queryCuratedArchive({
      division: params.division,
      q: cleanQ,
      trait: params.trait,
      sort: params.sort,
      page: safePage,
      limit: safeLimit,
      favoritesOnly: Boolean(params.favoritesOnly),
      favoriteIds: params.favoriteIds ?? [],
    });
  }

  const cacheKey = `${params.scope}|${params.division}|${params.trait ?? "all"}|${params.sort}|${cleanQ.toLowerCase()}|${safePage}|${safeLimit}`;
  const cached = queryCache.get(cacheKey);
  if (cached) return cached;

  const result =
    params.scope === "registry"
      ? await queryGbifRegistry({
          division: params.division,
          q: cleanQ,
          trait: params.trait,
          sort: params.sort,
          page: safePage,
          limit: safeLimit,
        })
      : await queryIllustratedWorldFlora({
          division: params.division,
          q: cleanQ,
          trait: params.trait,
          sort: params.sort,
          page: safePage,
          limit: safeLimit,
        });

  queryCache.set(cacheKey, result);
  return result;
}

export function isValidWorldSpeciesId(id: string): boolean {
  return /^(inat-\d{1,10}|gbif-\d{1,12}|[a-z0-9-]{2,80})$/.test(id);
}

async function fetchWikipediaSummaryByTitle(scientificName: string): Promise<{
  extract?: string;
  url?: string;
  thumb?: string;
  full?: string;
} | null> {
  try {
    const slug = encodeURIComponent(scientificName.trim().replace(/\s+/g, "_"));
    const data = await fetchJsonWithTimeout<{
      extract?: string;
      content_urls?: { desktop?: { page?: string } };
      thumbnail?: { source?: string };
      originalimage?: { source?: string };
    }>(`https://en.wikipedia.org/api/rest_v1/page/summary/${slug}`, 4500);
    return {
      extract: data.extract?.trim(),
      url: data.content_urls?.desktop?.page,
      thumb: normalizeUrl(data.thumbnail?.source),
      full: normalizeUrl(data.originalimage?.source || data.thumbnail?.source),
    };
  } catch {
    return null;
  }
}

function inferBotanicalCategoryForDivision(division: string, family: string): BotanicalCategory {
  const d = division.toLowerCase();
  const f = family.toLowerCase();
  if (f === "cactaceae") return "Cacti";
  if (f === "crassulaceae" || f === "agavoideae" || f === "aizoaceae") return "Succulents";
  if (f === "poaceae" || f === "cyperaceae" || f === "juncaceae") return "Grasses";
  if (f === "nymphaeaceae" || f === "nelumbonaceae" || f === "potamogetonaceae" || d.includes("algae")) {
    return "Aquatic Plants";
  }
  if (d.includes("fern") || f === "polypodiaceae" || f === "pteridaceae" || f === "dryopteridaceae" || d.includes("moss") || d.includes("liverwort")) {
    return "Ferns";
  }
  if (d.includes("conifer") || f === "pinaceae" || f === "cupressaceae" || f === "fagaceae" || f === "betulaceae" || f === "salicaceae") {
    return "Trees";
  }
  if (f === "lamiaceae") return "Aromatic Plants";
  return "Flowers";
}

export function buildRichMonographForWorldSpecies(input: {
  id: string;
  commonName: string;
  scientificName: string;
  acceptedScientificName: string;
  synonyms: string[];
  division: string;
  taxonomy: {
    kingdom: string;
    order: string;
    family: string;
    genus: string;
    species: string;
  };
  description: string;
  distributionAreas: string[];
  conservationStatus?: string;
  observationsCount?: number;
  wikipediaUrl?: string;
  images: BotanicalImage[];
  references: WorldFloraSpeciesDetail["references"];
}): EnrichedBotanicalSpecies {
  const family = input.taxonomy.family || "Plantae";
  const familyLower = family.toLowerCase();
  const divLower = input.division.toLowerCase();
  const category = inferBotanicalCategoryForDivision(input.division, family);
  const regions =
    input.distributionAreas.length > 0
      ? input.distributionAreas.slice(0, 6)
      : divLower.includes("algae")
        ? ["Marine & Coastal Basins", "Temperate & Boreal Waters"]
        : ["Documented across global floristic survey regions"];

  const isAlgae = divLower.includes("algae") || input.taxonomy.kingdom === "Chromista";
  const isMossOrLiverwort = divLower.includes("moss") || divLower.includes("liverwort") || divLower.includes("hornwort");
  const isFern = divLower.includes("fern");
  const isConifer = divLower.includes("conifer") || divLower.includes("gymnosperm");
  const isCactus = familyLower === "cactaceae";
  const isSucculent = isCactus || familyLower === "crassulaceae" || familyLower === "aizoaceae";
  const isGrass = familyLower === "poaceae" || familyLower === "cyperaceae";
  const isOrchid = familyLower === "orchidaceae";
  const isAroid = familyLower === "araceae";

  // Conservative, family-accurate toxicity & handling classification
  const highToxFamilies = new Set(["apocynaceae", "solanaceae", "ranunculaceae", "colchicaceae", "taxaceae", "thymelaeaceae"]);
  const mildToxFamilies = new Set(["araceae", "euphorbiaceae", "amaryllidaceae", "liliaceae", "papaveraceae", "ascpiadaceae"]);
  const severity: EnrichedBotanicalSpecies["toxicity"]["severity"] = highToxFamilies.has(familyLower)
    ? "Moderately toxic"
    : mildToxFamilies.has(familyLower)
      ? "Mildly toxic"
      : "Non-toxic";

  const flowerColors = isAlgae || isMossOrLiverwort || isFern || isConifer
    ? ["Emerald Green", "Olive & Bronze", "Chlorophyll Tones"]
    : isOrchid
      ? ["Violet", "Cream White", "Golden Throat"]
      : isGrass
        ? ["Golden Wheat", "Pale Green", "Silvery"]
        : ["Natural Botanical Tones", "Cream", "Soft Rose or Gold"];

  const sunlight = isAlgae
    ? "Aquatic filtered daylight; shallow coastal or illuminated freshwater photic zones."
    : isMossOrLiverwort || isFern
      ? "Filtered shade to bright indirect understory light; shield from harsh midday sun."
      : isCactus || isSucculent || isGrass
        ? "Full direct sun (6+ hours daily) for compact form and vigorous growth."
        : isConifer
          ? "Full sun to light dappled canopy exposure with open air circulation."
          : "Bright sun to partial dappled light depending on local climate zone.";

  const watering = isAlgae
    ? "Submerged marine or freshwater aquatic organism; sustained water chemistry is essential."
    : isMossOrLiverwort
      ? "Consistent atmospheric and substrate moisture with clean, low-mineral misting."
      : isFern
        ? "Keep humus-rich root zone evenly moist without stagnant waterlogging."
        : isSucculent
          ? "Allow substrate to dry out between deep, infrequent soakings."
          : "Balanced moisture when the upper 3–4 cm of soil begins to dry.";

  const soilPh = isMossOrLiverwort || isFern
    ? "5.0–6.2 (Acidic woodland humus)"
    : isCactus || isSucculent
      ? "6.0–7.5 (Mineral grit)"
      : isAlgae
        ? "6.8–8.2 (Aquatic pH)"
        : "5.8–7.0 (Neutral to slightly acidic)";

  const soilType = isAlgae
    ? "Saline coastal rockpool, reef substrate, or clean freshwater column."
    : isMossOrLiverwort
      ? "Moisture-retentive bark, woodland rock, or peat-free bryophyte mat."
      : isSucculent
        ? "Coarse gritty cactus & pumice blend with rapid drainage."
        : isOrchid
          ? "Chunky fir bark, sphagnum moss, and perlite epiphytic mix."
          : "Well-drained loamy garden soil enriched with aged leaf mold or compost.";

  const temperatureRange = isAlgae
    ? "8°C – 24°C water temperature depending on latitudinal ecotype."
    : isConifer
      ? "-15°C – 26°C across cool temperate and montane seasons."
      : isOrchid || isAroid
        ? "16°C – 29°C frost-free tropical to subtropical warmth."
        : "10°C – 28°C moderate seasonal growing band.";

  const humidity = isMossOrLiverwort || isFern || isAroid
    ? "High ambient humidity (60%–85%) prevents frond and leaf margin crisping."
    : isSucculent
      ? "Low to moderate humidity (25%–45%) with strong airflow."
      : "Moderate natural humidity (40%–65%).";

  return {
    id: input.id,
    commonName: input.commonName,
    scientificName: input.scientificName,
    acceptedScientificName: input.acceptedScientificName,
    synonyms: input.synonyms,
    taxonomy: {
      kingdom: input.taxonomy.kingdom || "Plantae",
      order: input.taxonomy.order || "Unclassified",
      family,
      genus: input.taxonomy.genus || input.scientificName.split(" ")[0] || "Plantae",
      species: input.scientificName,
    },
    plantType: `${input.division} (${family})`,
    category,
    secondaryCategories: [category === "Flowers" ? "Medicinal Plants" : "Flowers"],
    wikiTitle: input.scientificName.replace(/\s+/g, "_"),
    origin: {
      nativeRegions: regions,
      countriesOrRegions:
        input.distributionAreas.length > 0
          ? input.distributionAreas.join(", ")
          : "Recorded in international herbarium collections and regional flora checklists.",
      naturalHabitat: isAlgae
        ? "Coastal intertidal ledges, benthic reef shelves, or sunlit freshwater basins."
        : isMossOrLiverwort
          ? "Damp forest floors, shaded streambanks, stone faces, and mossy bark."
          : isFern
            ? "Humid woodland understories, rocky ravines, and sheltered temperate groves."
            : isConifer
              ? "Montane slopes, boreal woodlands, or well-drained temperate ridges."
              : `Wild meadows, woodland margins, and ecosystems typical of family ${family}.`,
      climatePreference: isAlgae
        ? "Cool-temperate to warm marine or freshwater aquatic regimes."
        : isSucculent
          ? "Warm arid, semi-arid, or seasonally dry rocky habitats."
          : "Temperate to subtropical seasonal climates with natural rainfall cycles.",
      soilPreference: soilType,
      nativeStatusNote:
        input.observationsCount && input.observationsCount > 0
          ? `Supported by ${input.observationsCount.toLocaleString()} verified field observations in biodiversity archives.`
          : "Accepted species record curated from GBIF Backbone Taxonomy and World Flora Online.",
    },
    description: input.description,
    characteristics: {
      height: isAlgae
        ? "0.05 m – 3 m+ thallus or kelp frond"
        : isMossOrLiverwort
          ? "1 cm – 12 cm cushion or carpet"
          : isConifer
            ? "4 m – 35 m woody canopy habit"
            : "0.2 m – 2.5 m depending on site vigor",
      spreadOrHabit: isAlgae
        ? "Floating, benthic attached, or filamentous photosynthetic colony"
        : isMossOrLiverwort
          ? "Dense bryophyte mat anchoring moisture across rock or soil"
          : isFern
            ? "Arching rosette of unfurling fiddlehead fronds"
            : `Characteristic growth architecture of genus ${input.taxonomy.genus} within family ${family}.`,
      leafStructure: isAlgae
        ? "Photosynthetic thallus blades rich in chlorophyll and accessory pigments."
        : isMossOrLiverwort
          ? "Delicate single-cell-thick phyllids lacking true vascular xylem."
          : isFern
            ? "Compound pinnate fronds (megaphylls) uncoiling from rhizomes."
            : isConifer
              ? "Resinous evergreen needles or scale-like foliage adapted for water retention."
              : `Foliage morphology consistent with ${family}, arranged for optimal light capture.`,
      flowerStructure: isAlgae || isMossOrLiverwort || isFern
        ? "Non-flowering cryptogam reproducing via microscopic spores or gametes rather than petals."
        : isConifer
          ? "Gymnosperm bearing wind-pollinated pollen and woody ovulate cones instead of true flowers."
          : `Characteristic floral symmetry and reproductive anatomy of family ${family}.`,
      flowerColors,
      bloomingSeason:
        isAlgae || isMossOrLiverwort || isFern
          ? "Spore & reproductive cycle peaks during humid spring–autumn seasons."
          : "Active seasonal flowering during peak daylight and regional warmth.",
      fruit:
        isAlgae || isMossOrLiverwort || isFern
          ? "Spore capsules (sporangia) or reproductive conceptacles; no true botanical fruit."
          : isConifer
            ? "Woody or fleshy seed cones maturing over one to two growing seasons."
            : `Seed-bearing botanical capsule, achene, pod, or berry characteristic of ${family}.`,
      seeds:
        isAlgae || isMossOrLiverwort || isFern
          ? "Disperses microscopic motile zoospores or wind/water-borne haploid spores."
          : "Produces viable seeds adapted for wind, gravity, water, or wildlife dispersal.",
      rootSystem: isAlgae
        ? "Rootless holdfast anchoring directly to stone, reef, or submerged timber."
        : isMossOrLiverwort
          ? "Fine hair-like rhizoids for surface attachment; absorbs water directly through leaves."
          : "Fibrous or taproot vascular network with mycorrhizal soil associations.",
      lifespan: isConifer ? "Long-lived perennial (decades to centuries)" : "Perennial or seasonal wild cycle",
      growthRate: isConifer || isSucculent ? "Slow" : "Moderate",
    },
    growingGuide: {
      sunlight,
      watering,
      soilType,
      soilPh,
      temperatureRange,
      humidity,
      fertilizer: isAlgae
        ? "Relies on dissolved natural marine/freshwater trace minerals; avoid synthetic garden fertilizers."
        : isMossOrLiverwort
          ? "Requires no fertilizer; thrives on clean rainwater and ambient organic dust."
          : "Balanced low-dose organic compost or slow-release botanical feed in spring.",
      propagation: isAlgae || isMossOrLiverwort || isFern
        ? ["Spore culture on sterile substrate", "Careful clump division"]
        : ["Mature seed sowing", "Stem or rootstock division", "Semi-ripe botanical cuttings"],
      plantingSeason: "Spring or early autumn during mild soil temperatures",
      potOrGardenRequirements: isAlgae
        ? "Studied in natural aquatic ecosystems or specialized marine/freshwater research aquaria."
        : `Plant in ${soilType.toLowerCase()} with ample root space and seasonal airflow.`,
      pruning: isAlgae || isMossOrLiverwort
        ? "Remove dead or fouled tissue gently without disturbing natural attachment."
        : "Remove spent growth or damaged stems after seasonal dormancy.",
      commonMistakes: [
        isAlgae
          ? "Exposing aquatic species to stagnant water or sudden salinity shifts."
          : "Overwatering poorly drained substrates during cool winter dormancy.",
        "Ignoring native light and regional temperature tolerances documented in field records.",
      ],
    },
    uses: {
      ornamental: isAlgae
        ? "Valued in botanical research herbaria and educational marine ecology displays."
        : `Appreciated in naturalistic botanical collections, conservation gardens, and ${family} taxonomic beds.`,
      environmental:
        "Contributes primary photosynthetic oxygen production, microhabitat shelter, and soil or aquatic food-web stability.",
      culturalSignificance:
        "Catalogued in global botanical herbaria and citizen-science biodiversity initiatives for planetary flora preservation.",
      ...(familyLower === "lamiaceae" || familyLower === "apiaceae"
        ? {
            fragranceAndCosmetics: `Members of family ${family} are noted for aromatic foliar essential oils researched in botany and perfumery.`,
          }
        : {}),
    },
    toxicity: {
      severity,
      toxicParts:
        severity === "Non-toxic"
          ? "No major toxic alkaloids flagged for family baseline (verify individual species before edible use)"
          : `Sap, seeds, or foliage in certain ${family} species may contain active glycosides or calcium oxalates`,
      humans:
        severity === "Non-toxic"
          ? "Not known for acute contact toxicity, though unverified wild specimens should never be consumed without positive expert identification."
          : `Many taxa in ${family} synthesize defensive phytochemicals; treat wild foliage as ornamental/botanical study material only and do not ingest.`,
      catsAndDogs:
        severity === "Non-toxic"
          ? "Generally low-concern foliage, though chewing wild plants can still cause mild stomach upset in pets."
          : `Keep away from curious pets; ${family} species can trigger drooling or gastrointestinal irritation if chewed.`,
      skinIrritation:
        isCactus
          ? "Physical spines and barbed glochids can pierce skin; wear thick protective gloves."
          : "Minimal skin risk for most specimens; rinse hands after handling plant sap.",
      safeHandling:
        "Observe and photograph in wild habitats responsibly; verify taxonomic identity with authoritative floras before handling or propagating.",
    },
    ecologicalImportance: {
      pollinators:
        isAlgae || isMossOrLiverwort || isFern
          ? "Non-flowering lineage—disperses via water currents, humidity droplets, or gentle air currents rather than insect pollination."
          : isConifer || isGrass
            ? "Primarily wind-pollinated, releasing seasonal pollen while sheltering diverse canopy and meadow invertebrates."
            : "Supports native bees, hoverflies, butterflies, or specialized regional pollinators within its ecosystem.",
      wildlifeInteractions:
        "Provides foundational cover, spore/seed forage, or oxygen-rich microhabitats for local fauna.",
      environmentalBenefits:
        "Stabilizes substrates, cycles carbon and nutrients, and preserves genetic biodiversity.",
      conservationStatus:
        input.conservationStatus || "Tracked via GBIF & IUCN biodiversity specimen monitoring networks.",
    },
    interestingFacts: [
      `${input.acceptedScientificName} belongs to family ${family} within ${input.division}, catalogued across international botanical herbaria.`,
      input.observationsCount
        ? `Naturalists and botanists have logged ${input.observationsCount.toLocaleString()} verified field observations for this taxon on iNaturalist.`
        : `Recorded in the GBIF Backbone Taxonomy and World Flora Online reference registries for global flora indexing.`,
      isAlgae
        ? "Photosynthetic algae supply over half of Earth's atmospheric oxygen and form the primary base of aquatic food webs."
        : isMossOrLiverwort
          ? "Bryophytes act as living ecological sponges, absorbing rainwater and slowly releasing moisture into forest soils."
          : isFern
            ? "Fern lineages predate flowering plants by over 200 million years, preserving ancient vascular spore reproduction."
            : `Shares ancestral floral and genetic traits across genus ${input.taxonomy.genus}, informing comparative plant systematics.`,
      "Part of EDEN's universal taxonomic encyclopedia integrating curated monographs with 480,000+ documented world species.",
    ],
    images: input.images,
    references: input.references,
  };
}

export async function getWorldSpeciesDetail(rawId: string): Promise<WorldFloraSpeciesDetail | null> {
  const id = rawId.trim();
  if (!isValidWorldSpeciesId(id)) return null;

  const cached = detailCache.get(id);
  if (cached) return cached;

  // 1. Check Curated 100 Monographs first
  const curatedDirect = BOTANICAL_ENCYCLOPEDIA.find((s) => s.id === id);
  if (curatedDirect) {
    const detail: WorldFloraSpeciesDetail = {
      id: curatedDirect.id,
      sourceArchive: "curated",
      curatedSpecies: curatedDirect,
      monograph: curatedDirect,
      commonName: curatedDirect.commonName,
      scientificName: curatedDirect.scientificName,
      acceptedScientificName: curatedDirect.acceptedScientificName,
      synonyms: curatedDirect.synonyms,
      division: curatedDirect.category,
      plantType: curatedDirect.plantType,
      taxonomy: {
        kingdom: curatedDirect.taxonomy.kingdom,
        order: curatedDirect.taxonomy.order,
        family: curatedDirect.taxonomy.family,
        genus: curatedDirect.taxonomy.genus,
        species: curatedDirect.taxonomy.species,
      },
      description: curatedDirect.description,
      images: curatedDirect.images,
      distributionAreas: curatedDirect.origin.nativeRegions,
      conservationStatus: curatedDirect.ecologicalImportance.conservationStatus,
      references: curatedDirect.references,
    };
    detailCache.set(id, detail);
    return detail;
  }

  // 2. iNaturalist Taxon Detail (inat-<id>)
  if (id.startsWith("inat-")) {
    const taxonId = Number.parseInt(id.slice(5), 10);
    if (!Number.isFinite(taxonId) || taxonId <= 0) return null;

    const inatData = await fetchJsonWithTimeout<{ results?: INatTaxonRaw[] }>(
      `https://api.inaturalist.org/v1/taxa/${taxonId}?locale=en`,
      7000,
    );
    const t = inatData.results?.[0];
    if (!t) return null;

    const curatedMatch = CURATED_BY_SCIENTIFIC.get(t.name.toLowerCase());
    const family = getAncestorByRank(t.ancestors, "family") || curatedMatch?.taxonomy.family || "Plantae";
    const order = getAncestorByRank(t.ancestors, "order") || curatedMatch?.taxonomy.order || "Unclassified";
    const genus = getAncestorByRank(t.ancestors, "genus") || t.name.split(" ")[0] || "";
    const phylum = getAncestorByRank(t.ancestors, "phylum");
    const className = getAncestorByRank(t.ancestors, "class");
    const kingdom = getAncestorByRank(t.ancestors, "kingdom") || "Plantae";
    const division = inferDivisionLabel(phylum, className);
    const engCommon = isEnglishText(t.preferred_common_name)
      ? titleCaseCommon(t.preferred_common_name)
      : undefined;
    const commonName = engCommon || curatedMatch?.commonName || t.name;

    const [wikiSummary, gbifMatch] = await Promise.all([
      t.wikipedia_summary ? Promise.resolve(null) : fetchWikipediaSummaryByTitle(t.name),
      fetchJsonWithTimeout<{ usageKey?: number; scientificName?: string; authorship?: string }>(
        `https://api.gbif.org/v1/species/match?name=${encodeURIComponent(t.name)}&strict=true`,
        4500,
      ).catch(() => null),
    ]);

    const images: BotanicalImage[] = [];
    const seenUrls = new Set<string>();
    for (const tp of t.taxon_photos ?? []) {
      if (!tp.photo) continue;
      const mapped = mapInatPhotoToBotanicalImage(tp.photo, t.id, `${commonName} (${t.name})`);
      if (mapped && !seenUrls.has(mapped.url)) {
        seenUrls.add(mapped.url);
        images.push(mapped);
      }
      if (images.length >= 6) break;
    }
    if (images.length === 0 && t.default_photo) {
      const mapped = mapInatPhotoToBotanicalImage(t.default_photo, t.id, `${commonName} (${t.name})`);
      if (mapped) images.push(mapped);
    }

    const description =
      sanitizeEnglishText(t.wikipedia_summary, "") ||
      sanitizeEnglishText(wikiSummary?.extract, "") ||
      curatedMatch?.description ||
      `${t.name} is a documented botanical species belonging to family ${family} (${division}).`;

    const references = [
      {
        title: `${t.name} — iNaturalist Taxon Record`,
        institution: "iNaturalist",
        url: `https://www.inaturalist.org/taxa/${t.id}`,
      },
      ...(gbifMatch?.usageKey
        ? [
            {
              title: `${t.name} — GBIF Backbone Taxonomy`,
              institution: "Global Biodiversity Information Facility (GBIF)",
              url: `https://www.gbif.org/species/${gbifMatch.usageKey}`,
            },
          ]
        : []),
      ...(t.wikipedia_url || wikiSummary?.url
        ? [
            {
              title: `${t.name} — Wikipedia`,
              institution: "Wikipedia",
              url: t.wikipedia_url || wikiSummary?.url || "",
            },
          ]
        : []),
      {
        title: `${t.name} — World Flora Online Search`,
        institution: "World Flora Online (WFO)",
        url: `https://www.worldfloraonline.org/search?query=${encodeURIComponent(t.name)}`,
      },
    ];

    const conservationText = t.conservation_status
      ? `${t.conservation_status.status_name || t.conservation_status.status || "Assessed"}${
          t.conservation_status.authority && isEnglishText(t.conservation_status.authority)
            ? ` (${t.conservation_status.authority})`
            : ""
        }`
      : undefined;

    const monograph =
      curatedMatch ??
      buildRichMonographForWorldSpecies({
        id,
        commonName,
        scientificName: t.name,
        acceptedScientificName: gbifMatch?.scientificName || t.name,
        synonyms: [],
        division,
        taxonomy: { kingdom, order, family, genus, species: t.name },
        description,
        distributionAreas: [],
        conservationStatus: conservationText,
        observationsCount: t.observations_count,
        wikipediaUrl: t.wikipedia_url || wikiSummary?.url,
        images,
        references,
      });

    const detail: WorldFloraSpeciesDetail = {
      id,
      sourceArchive: "inaturalist",
      curatedSpecies: curatedMatch,
      monograph,
      commonName,
      scientificName: t.name,
      acceptedScientificName: gbifMatch?.scientificName || t.name,
      authorship: gbifMatch?.authorship,
      synonyms: [],
      division,
      plantType: division,
      taxonomy: {
        kingdom,
        phylum,
        className,
        order,
        family,
        genus,
        species: t.name,
      },
      description,
      images,
      distributionAreas: [],
      conservationStatus: conservationText,
      observationsCount: t.observations_count,
      wikipediaUrl: t.wikipedia_url || wikiSummary?.url,
      gbifKey: gbifMatch?.usageKey,
      inatId: t.id,
      references,
    };
    detailCache.set(id, detail);
    return detail;
  }

  // 3. GBIF Species Record (gbif-<usageKey>)
  if (id.startsWith("gbif-")) {
    const gbifKey = Number.parseInt(id.slice(5), 10);
    if (!Number.isFinite(gbifKey) || gbifKey <= 0) return null;

    const sp = await fetchJsonWithTimeout<{
      key: number;
      scientificName: string;
      canonicalName?: string;
      authorship?: string;
      taxonomicStatus?: string;
      kingdom?: string;
      phylum?: string;
      class?: string;
      order?: string;
      family?: string;
      genus?: string;
      species?: string;
    }>(`https://api.gbif.org/v1/species/${gbifKey}`, 7000);

    const canonical = sp.canonicalName || sp.species || sp.scientificName;
    const curatedMatch = CURATED_BY_SCIENTIFIC.get(canonical.toLowerCase());

    const [vernRes, synRes, distRes, wikiSummary, inatRes, commonsImgs, occImgs] = await Promise.all([
      fetchJsonWithTimeout<{ results?: { vernacularName?: string; language?: string }[] }>(
        `https://api.gbif.org/v1/species/${gbifKey}/vernacularNames?limit=25`,
        4500,
      ).catch(() => ({ results: [] })),
      fetchJsonWithTimeout<{ results?: { scientificName?: string }[] }>(
        `https://api.gbif.org/v1/species/${gbifKey}/synonyms?limit=12`,
        4500,
      ).catch(() => ({ results: [] })),
      fetchJsonWithTimeout<{ results?: { locality?: string; country?: string }[] }>(
        `https://api.gbif.org/v1/species/${gbifKey}/distributions?limit=20`,
        4500,
      ).catch(() => ({ results: [] })),
      fetchWikipediaSummaryByTitle(canonical),
      fetchJsonWithTimeout<{ results?: INatTaxonRaw[] }>(
        `https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(canonical)}&rank=species&locale=en&per_page=3`,
        4500,
      ).catch(() => ({ results: [] })),
      fetchWikimediaCommonsPhotos(canonical, `${canonical} — Specimen`, 4),
      fetchGbifOccurrenceImages(gbifKey, canonical, canonical, 4),
    ]);

    const engVern = pickEnglishVernacularName(vernRes.results);
    const commonName = engVern || curatedMatch?.commonName || canonical;
    const division = inferDivisionLabel(sp.phylum, sp.class);

    const inatMatch = inatRes.results?.find((r) => r.name.toLowerCase() === canonical.toLowerCase());
    const images: BotanicalImage[] = [];
    const seenUrls = new Set<string>();

    if (inatMatch) {
      for (const tp of inatMatch.taxon_photos ?? []) {
        if (!tp.photo) continue;
        const mapped = mapInatPhotoToBotanicalImage(tp.photo, inatMatch.id, `${commonName} (${canonical})`);
        if (mapped && !seenUrls.has(mapped.url)) {
          seenUrls.add(mapped.url);
          images.push(mapped);
        }
        if (images.length >= 6) break;
      }
      if (images.length === 0 && inatMatch.default_photo) {
        const mapped = mapInatPhotoToBotanicalImage(inatMatch.default_photo, inatMatch.id, `${commonName} (${canonical})`);
        if (mapped) {
          seenUrls.add(mapped.url);
          images.push(mapped);
        }
      }
    }

    if (wikiSummary?.thumb && !seenUrls.has(wikiSummary.thumb) && !/\.(pdf|djvu|svg)(\.|$)/i.test(wikiSummary.thumb)) {
      seenUrls.add(wikiSummary.thumb);
      images.push({
        url: wikiSummary.thumb,
        thumbUrl: wikiSummary.thumb,
        fullUrl: wikiSummary.full || wikiSummary.thumb,
        caption: `${commonName} (${canonical})`,
        author: "Wikipedia / Wikimedia Commons",
        license: "Open / CC-BY-SA",
        sourceUrl: wikiSummary.url || `https://en.wikipedia.org/wiki/${encodeURIComponent(canonical.replace(/ /g, "_"))}`,
        sourceName: "Wikimedia Commons",
      });
    }

    for (const img of [...commonsImgs, ...occImgs]) {
      if (images.length >= 6) break;
      if (!seenUrls.has(img.url)) {
        seenUrls.add(img.url);
        images.push({
          ...img,
          caption: `${commonName} (${canonical})`,
        });
      }
    }

    // Keep detail gallery strictly species-specific (never substitute another species' photo)

    const synonyms = Array.from(
      new Set(
        (synRes.results ?? [])
          .map((s) => s.scientificName?.trim())
          .filter((s): s is string => Boolean(s && s !== sp.scientificName && isEnglishText(s))),
      ),
    ).slice(0, 10);

    const distributionAreas = Array.from(
      new Set(
        (distRes.results ?? [])
          .map((d) => d.locality || d.country)
          .filter((d): d is string => Boolean(d && isEnglishText(d))),
      ),
    ).slice(0, 18);

    const description =
      sanitizeEnglishText(wikiSummary?.extract, "") ||
      sanitizeEnglishText(inatMatch?.wikipedia_summary, "") ||
      curatedMatch?.description ||
      `${sp.scientificName} is an accepted botanical species classified in family ${sp.family || "Plantae"} (${division}).`;

    const references = [
      {
        title: `${sp.scientificName} — GBIF Backbone Taxonomy`,
        institution: "Global Biodiversity Information Facility (GBIF)",
        url: `https://www.gbif.org/species/${sp.key}`,
      },
      {
        title: `${canonical} — World Flora Online`,
        institution: "World Flora Online (WFO)",
        url: `https://www.worldfloraonline.org/search?query=${encodeURIComponent(canonical)}`,
      },
      {
        title: `${canonical} — Catalogue of Life`,
        institution: "Catalogue of Life",
        url: `https://www.catalogueoflife.org/data/search?q=${encodeURIComponent(canonical)}`,
      },
      ...(wikiSummary?.url
        ? [
            {
              title: `${canonical} — Wikipedia`,
              institution: "Wikipedia",
              url: wikiSummary.url,
            },
          ]
        : []),
    ];

    const conservationStatus =
      inatMatch?.conservation_status?.status_name && isEnglishText(inatMatch.conservation_status.status_name)
        ? inatMatch.conservation_status.status_name
        : undefined;

    const monograph =
      curatedMatch ??
      buildRichMonographForWorldSpecies({
        id,
        commonName,
        scientificName: canonical,
        acceptedScientificName: sp.scientificName,
        synonyms,
        division,
        taxonomy: {
          kingdom: sp.kingdom || "Plantae",
          order: sp.order || "Unclassified",
          family: sp.family || "Unclassified",
          genus: sp.genus || canonical.split(" ")[0] || "",
          species: canonical,
        },
        description,
        distributionAreas,
        conservationStatus,
        observationsCount: inatMatch?.observations_count,
        wikipediaUrl: wikiSummary?.url,
        images,
        references,
      });

    const detail: WorldFloraSpeciesDetail = {
      id,
      sourceArchive: "gbif",
      curatedSpecies: curatedMatch,
      monograph,
      commonName,
      scientificName: canonical,
      acceptedScientificName: sp.scientificName,
      authorship: sp.authorship,
      taxonomicStatus: sp.taxonomicStatus,
      synonyms,
      division,
      plantType: division,
      taxonomy: {
        kingdom: sp.kingdom || "Plantae",
        phylum: sp.phylum,
        className: sp.class,
        order: sp.order || "Unclassified",
        family: sp.family || "Unclassified",
        genus: sp.genus || canonical.split(" ")[0] || "",
        species: canonical,
      },
      description,
      images,
      distributionAreas,
      conservationStatus,
      observationsCount: inatMatch?.observations_count,
      wikipediaUrl: wikiSummary?.url,
      gbifKey: sp.key,
      inatId: inatMatch?.id,
      references,
    };

    detailCache.set(id, detail);
    return detail;
  }

  return null;
}

export async function getBotanicalSuggestions(rawQ: string, limit = 8): Promise<BotanicalSuggestion[]> {
  const q = rawQ.trim();
  if (q.length < 2) return [];
  const safeLimit = Math.max(1, Math.min(12, limit));
  const mappedTaxon = COMMON_TO_BOTANICAL_TAXON[q.toLowerCase()]?.taxon;

  const curatedHits = queryBotanicalLibrary({
    q,
    limit: safeLimit,
    sort: "featured",
  }).items;

  const suggestions: BotanicalSuggestion[] = curatedHits.map((sp) => ({
    id: sp.id,
    commonName: sp.commonName,
    scientificName: sp.scientificName,
    family: sp.taxonomy.family,
    division: sp.category,
    sourceArchive: "curated",
    thumbUrl: sp.images[0]?.thumbUrl || sp.images[0]?.url,
  }));

  if (suggestions.length >= safeLimit || process.env.VITEST) {
    return suggestions.slice(0, safeLimit);
  }

  try {
    const queryTerm = mappedTaxon || q;
    const url = `https://api.inaturalist.org/v1/taxa?taxon_id=47126,48222&rank=species&is_active=true&locale=en&per_page=18&q=${encodeURIComponent(queryTerm)}`;
    const data = await fetchJsonWithTimeout<{ results?: INatTaxonRaw[] }>(url, 2200);
    const seen = new Set(suggestions.map((s) => s.scientificName.toLowerCase()));

    const extraCandidates: { sug: BotanicalSuggestion; score: number }[] = [];
    for (const t of data.results ?? []) {
      if (seen.has(t.name.toLowerCase())) continue;
      const mapped = mapInatRawToWorldItem(t);
      if (!isStrictlyRelevantWorldItem(mapped, q, mappedTaxon)) continue;
      seen.add(t.name.toLowerCase());
      extraCandidates.push({
        score: scoreWorldCatalogRelevance(mapped, q, mappedTaxon),
        sug: {
          id: mapped.id,
          commonName: mapped.commonName,
          scientificName: mapped.scientificName,
          family: mapped.family,
          division: mapped.division,
          sourceArchive: "inaturalist",
          thumbUrl: t.default_photo?.medium_url,
        },
      });
    }
    extraCandidates.sort((a, b) => b.score - a.score);
    for (const c of extraCandidates) {
      if (suggestions.length >= safeLimit) break;
      suggestions.push(c.sug);
    }
  } catch {
    // Graceful fallback to curated suggestions
  }

  return suggestions.slice(0, safeLimit);
}

export function getWorldFloraOverview() {
  return {
    totalDocumentedSpecies: 480116,
    totalPlantaeSpecies: 446842,
    totalIllustratedSpecies: 292857,
    curatedMonographs: BOTANICAL_ENCYCLOPEDIA.length,
    scopes: {
      illustrated: {
        label: "Illustrated World Flora",
        total: 292857,
        divisions: ILLUSTRATED_DIVISIONS.map(({ id, label, scientificGroup, count }) => ({
          id,
          label,
          scientificGroup,
          count,
        })),
      },
      registry: {
        label: "Complete Taxonomic Registry (GBIF)",
        total: 480116,
        divisions: REGISTRY_DIVISIONS.map(({ id, label, scientificGroup, count }) => ({
          id,
          label,
          scientificGroup,
          count,
        })),
      },
    },
  };
}

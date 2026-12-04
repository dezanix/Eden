import { AQUATIC_SPECIES } from "./aquatic";
import { CLIMBER_FERN_GRASS_SHRUB_SPECIES } from "./climbersFernsGrassesShrubs";
import { FLOWERS_PART_1 } from "./flowersPart1";
import { FLOWERS_PART_2 } from "./flowersPart2";
import { INDOOR_SPECIES } from "./indoor";
import { BOTANICAL_MEDIA } from "./mediaManifest";
import { MEDICINAL_AND_AROMATIC_SPECIES } from "./medicinal";
import { SUCCULENT_AND_CACTI_SPECIES } from "./succulentsAndCacti";
import { TREE_SPECIES } from "./trees";
import {
  BOTANICAL_CATEGORIES,
  type BotanicalCategory,
  type BotanicalSpecies,
  type EnrichedBotanicalSpecies,
} from "./types";

export * from "./types";
export { BOTANICAL_MEDIA } from "./mediaManifest";

const RAW_SPECIES: BotanicalSpecies[] = [
  ...FLOWERS_PART_1,
  ...FLOWERS_PART_2,
  ...TREE_SPECIES,
  ...INDOOR_SPECIES,
  ...MEDICINAL_AND_AROMATIC_SPECIES,
  ...AQUATIC_SPECIES,
  ...SUCCULENT_AND_CACTI_SPECIES,
  ...CLIMBER_FERN_GRASS_SHRUB_SPECIES,
];

export const BOTANICAL_ENCYCLOPEDIA: EnrichedBotanicalSpecies[] = RAW_SPECIES.map((species) => ({
  ...species,
  images: BOTANICAL_MEDIA[species.id] ?? [],
}));

const SPECIES_BY_ID = new Map<string, EnrichedBotanicalSpecies>(
  BOTANICAL_ENCYCLOPEDIA.map((s) => [s.id, s]),
);

export function getBotanicalSpeciesById(id: string): EnrichedBotanicalSpecies | undefined {
  return SPECIES_BY_ID.get(id);
}

export function getBotanicalFamilyCount(): number {
  return new Set(BOTANICAL_ENCYCLOPEDIA.map((s) => s.taxonomy.family)).size;
}

export function getBotanicalCategoryCounts(): Record<string, number> {
  const counts: Record<string, number> = {
    "All Plants": BOTANICAL_ENCYCLOPEDIA.length,
  };
  for (const cat of BOTANICAL_CATEGORIES) {
    if (cat === "All Plants") continue;
    counts[cat] = BOTANICAL_ENCYCLOPEDIA.filter(
      (s) => s.category === cat || s.secondaryCategories.includes(cat as BotanicalCategory),
    ).length;
  }
  return counts;
}

export type LibrarySortOption = "featured" | "name" | "scientific" | "family";

export interface LibraryQueryParams {
  q?: string;
  category?: string;
  trait?: string;
  sort?: LibrarySortOption;
  page?: number;
  limit?: number;
  favoritesOnly?: boolean;
  favoriteIds?: string[];
}

export interface LibraryQueryResult {
  items: EnrichedBotanicalSpecies[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasWholeWord(text: string, term: string): boolean {
  if (!text || !term) return false;
  const re = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(term)}(?:s|es)?(?:$|[^a-z0-9])`, "i");
  return re.test(text);
}

function hasWordPrefix(text: string, term: string): boolean {
  if (!text || !term) return false;
  const re = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(term)}`, "i");
  return re.test(text);
}

const BOTANICAL_QUERY_GENUS_ALIASES: Record<string, string[]> = {
  rose: ["rosa"],
  roses: ["rosa"],
  mango: ["mangifera"],
  mangoes: ["mangifera"],
  lotus: ["nelumbo"],
  sunflower: ["helianthus"],
  tulip: ["tulipa"],
  lily: ["lilium"],
  orchid: ["orchidaceae", "phalaenopsis"],
  cactus: ["cactaceae"],
  fern: ["polypodiopsida", "pteridophyta"],
  oak: ["quercus"],
  maple: ["acer"],
  pine: ["pinus"],
  jasmine: ["jasminum"],
  lavender: ["lavandula"],
  hibiscus: ["hibiscus"],
  daisy: ["bellis", "asteraceae"],
  palm: ["arecaceae"],
  bamboo: ["bambusoideae"],
};

function stripBotanicalAuthority(name: string): string {
  // Remove parenthetical author citations and trailing capitalized/initialed authority tokens after genus + epithet
  const withoutParens = name.replace(/\([^)]*\)/g, " ").trim();
  const tokens = withoutParens.split(/\s+/).filter(Boolean);
  if (tokens.length <= 2) return tokens.join(" ");
  const kept: string[] = [tokens[0]];
  for (let i = 1; i < tokens.length; i += 1) {
    const t = tokens[i];
    if (
      t === "×" ||
      t === "x" ||
      t === "var." ||
      t === "subsp." ||
      t === "ssp." ||
      t === "f." ||
      /^[a-z-]+$/.test(t)
    ) {
      kept.push(t);
    } else {
      break;
    }
  }
  return kept.join(" ");
}

function matchesSpeciesTerm(s: EnrichedBotanicalSpecies, term: string): boolean {
  const common = s.commonName.toLowerCase();
  const sci = s.scientificName.toLowerCase();
  const genus = s.taxonomy.genus.toLowerCase();
  const family = s.taxonomy.family.toLowerCase();
  const order = s.taxonomy.order.toLowerCase();
  const cleanSynonyms = s.synonyms.map(stripBotanicalAuthority).join(" ").toLowerCase();
  const aliases = BOTANICAL_QUERY_GENUS_ALIASES[term] ?? [];

  if (
    hasWholeWord(common, term) ||
    hasWholeWord(sci, term) ||
    hasWholeWord(genus, term) ||
    hasWholeWord(family, term) ||
    hasWholeWord(cleanSynonyms, term)
  ) {
    return true;
  }

  for (const alias of aliases) {
    if (
      genus === alias ||
      family === alias ||
      hasWholeWord(sci, alias) ||
      hasWholeWord(cleanSynonyms, alias)
    ) {
      return true;
    }
  }

  // Structural/group nouns (e.g. fern, cactus, palm, bamboo, orchid) can also match category or plantType
  const structuralGroupTerms = new Set(["cactus", "fern", "palm", "bamboo", "orchid"]);
  if (structuralGroupTerms.has(term)) {
    if (hasWholeWord(s.category, term) || hasWholeWord(s.plantType, term)) {
      return true;
    }
  }

  // Allow prefix match on botanical/taxonomic names only if >= 4 chars (e.g. "Rosmarinus", "Monst")
  if (
    term.length >= 4 &&
    (hasWordPrefix(common, term) ||
      hasWordPrefix(sci, term) ||
      hasWordPrefix(genus, term) ||
      hasWordPrefix(family, term) ||
      hasWordPrefix(order, term) ||
      hasWordPrefix(cleanSynonyms, term))
  ) {
    // Prevent "rose" from matching "rosemary" when searching specifically for "rose"
    if (term === "rose" && common.includes("rosemary") && !hasWholeWord(common, "rose")) {
      return false;
    }
    return true;
  }

  // Specific plant-name queries (like "rose", "mango", "lotus") must match plant identity, not prose or "Rose-pink" colors
  if (aliases.length > 0) {
    return false;
  }

  // Check habitat, origin, uses, and flower colors using STRICT whole-word boundaries (never "rose" in "rosette")
  const contextualProse = [
    s.plantType,
    s.category,
    s.secondaryCategories.join(" "),
    s.origin.nativeRegions.join(" "),
    s.origin.countriesOrRegions,
    s.origin.naturalHabitat,
    s.characteristics.flowerColors.join(" "),
    s.description,
    s.uses.ornamental,
    s.uses.culinary,
    s.uses.fragranceAndCosmetics,
    s.uses.industrialOrTimber,
    s.uses.culturalSignificance,
    s.uses.environmental,
    s.uses.medicinal?.traditionalUse,
    s.uses.medicinal?.researchSupported,
    s.uses.medicinal?.clinicalApplications,
  ]
    .filter(Boolean)
    .join(" ");

  return hasWholeWord(contextualProse, term);
}

function scoreSpeciesMatch(s: EnrichedBotanicalSpecies, q: string, terms: string[]): number {
  const common = s.commonName.toLowerCase();
  const sci = s.scientificName.toLowerCase();
  const accepted = s.acceptedScientificName.toLowerCase();
  const family = s.taxonomy.family.toLowerCase();
  const genus = s.taxonomy.genus.toLowerCase();
  const synonyms = s.synonyms.join(" ").toLowerCase();

  let score = 0;
  if (common === q || sci === q || accepted === q) score += 300;
  else if (hasWholeWord(common, q)) score += 220;
  else if (genus === q || hasWholeWord(sci, q)) score += 200;
  else if (common.startsWith(q) || sci.startsWith(q)) score += 110;

  if (family === q) score += 90;

  for (const term of terms) {
    const aliases = BOTANICAL_QUERY_GENUS_ALIASES[term] ?? [];
    if (hasWholeWord(common, term)) score += 90;
    else if (hasWordPrefix(common, term)) score += 28;

    if (genus === term || aliases.includes(genus)) score += 120;
    if (hasWholeWord(sci, term) || aliases.some((a) => hasWholeWord(sci, a))) score += 75;
    else if (hasWordPrefix(sci, term)) score += 32;

    if (hasWholeWord(family, term) || aliases.includes(family)) score += 45;
    if (hasWholeWord(synonyms, term) || aliases.some((a) => hasWholeWord(synonyms, a))) score += 35;
    if (hasWholeWord(s.origin.countriesOrRegions, term) || hasWholeWord(s.origin.nativeRegions.join(" "), term)) {
      score += 18;
    }
    if (hasWholeWord(s.description, term)) score += 10;
  }
  return score;
}

function matchesTrait(s: EnrichedBotanicalSpecies, trait?: string): boolean {
  if (!trait || trait === "all") return true;
  const t = trait.toLowerCase();
  if (t === "non-toxic") return s.toxicity.severity === "Non-toxic";
  if (t === "medicinal") return Boolean(s.uses.medicinal) || s.category === "Medicinal Plants" || s.secondaryCategories.includes("Medicinal Plants");
  if (t === "fragrant") return Boolean(s.uses.fragranceAndCosmetics) || s.category === "Aromatic Plants" || s.secondaryCategories.includes("Aromatic Plants");
  if (t === "indoor") return s.category === "Indoor Plants" || s.secondaryCategories.includes("Indoor Plants");
  if (t === "flowers") return s.category === "Flowers" || s.secondaryCategories.includes("Flowers");
  if (t === "aquatic") return s.category === "Aquatic Plants" || s.secondaryCategories.includes("Aquatic Plants");
  if (t === "succulents") {
    return (
      s.category === "Succulents" ||
      s.category === "Cacti" ||
      s.secondaryCategories.includes("Succulents") ||
      s.secondaryCategories.includes("Cacti")
    );
  }
  if (t === "shade") return s.growingGuide.sunlight.toLowerCase().includes("shade") || s.growingGuide.sunlight.toLowerCase().includes("indirect");
  if (t === "full-sun") return s.growingGuide.sunlight.toLowerCase().includes("full sun");
  return true;
}

export function queryBotanicalLibrary(params: LibraryQueryParams = {}): LibraryQueryResult {
  const q = (params.q ?? "").trim().toLowerCase();
  const category = params.category && params.category !== "All Plants" ? params.category : null;
  const trait = params.trait;
  const sort = params.sort ?? "featured";
  const page = Math.max(1, params.page ?? 1);
  const limit = Math.max(1, Math.min(120, params.limit ?? 24));
  const favSet = params.favoritesOnly ? new Set(params.favoriteIds ?? []) : null;
  const terms = q ? q.split(/\s+/).filter(Boolean) : [];

  let filtered = BOTANICAL_ENCYCLOPEDIA.filter((s) => {
    if (category && s.category !== category && !s.secondaryCategories.includes(category as BotanicalCategory)) {
      return false;
    }
    if (!matchesTrait(s, trait)) {
      return false;
    }
    if (favSet && !favSet.has(s.id)) {
      return false;
    }
    if (terms.length > 0 && !terms.every((t) => matchesSpeciesTerm(s, t))) {
      return false;
    }
    return true;
  });

  if (sort === "name") {
    filtered = [...filtered].sort((a, b) => a.commonName.localeCompare(b.commonName));
  } else if (sort === "scientific") {
    filtered = [...filtered].sort((a, b) => a.scientificName.localeCompare(b.scientificName));
  } else if (sort === "family") {
    filtered = [...filtered].sort(
      (a, b) => a.taxonomy.family.localeCompare(b.taxonomy.family) || a.commonName.localeCompare(b.commonName),
    );
  } else if (terms.length > 0) {
    filtered = [...filtered].sort(
      (a, b) => scoreSpeciesMatch(b, q, terms) - scoreSpeciesMatch(a, q, terms) || a.commonName.localeCompare(b.commonName),
    );
  }

  // Always keep photo-less entries at the end
  filtered = [...filtered].sort((a, b) => Number(b.images.length > 0) - Number(a.images.length > 0));

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * limit;
  const items = filtered.slice(start, start + limit);

  return {
    items,
    total,
    page: safePage,
    limit,
    totalPages,
  };
}

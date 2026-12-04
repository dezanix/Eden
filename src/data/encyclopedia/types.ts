export type BotanicalCategory =
  | "Flowers"
  | "Trees"
  | "Indoor Plants"
  | "Medicinal Plants"
  | "Aromatic Plants"
  | "Aquatic Plants"
  | "Succulents"
  | "Cacti"
  | "Climbers"
  | "Ferns"
  | "Grasses"
  | "Shrubs";

export const BOTANICAL_CATEGORIES: ("All Plants" | BotanicalCategory)[] = [
  "All Plants",
  "Flowers",
  "Trees",
  "Indoor Plants",
  "Medicinal Plants",
  "Aromatic Plants",
  "Aquatic Plants",
  "Succulents",
  "Cacti",
  "Climbers",
  "Ferns",
  "Grasses",
  "Shrubs",
];

export interface BotanicalImage {
  url: string;
  fullUrl: string;
  thumbUrl: string;
  caption: string;
  author: string;
  license: string;
  sourceUrl: string;
  sourceName: "Wikimedia Commons" | "iNaturalist" | "GBIF Occurrence";
  isGenusRepresentative?: boolean;
}

export interface BotanicalReference {
  title: string;
  institution: string;
  url: string;
}

export interface MedicinalProfile {
  traditionalUse: string;
  researchSupported: string;
  clinicalApplications: string;
  contraindications: string;
}

export interface BotanicalSpecies {
  id: string;
  commonName: string;
  scientificName: string;
  acceptedScientificName: string;
  synonyms: string[];
  taxonomy: {
    kingdom: string;
    order: string;
    family: string;
    genus: string;
    species: string;
  };
  plantType: string;
  category: BotanicalCategory;
  secondaryCategories: BotanicalCategory[];
  wikiTitle: string;
  linkedGardenSpeciesId?: string;
  origin: {
    nativeRegions: string[];
    countriesOrRegions: string;
    naturalHabitat: string;
    climatePreference: string;
    soilPreference: string;
    elevation?: string;
    nativeStatusNote: string;
  };
  description: string;
  characteristics: {
    height: string;
    spreadOrHabit: string;
    leafStructure: string;
    flowerStructure: string;
    flowerColors: string[];
    bloomingSeason: string;
    fruit: string;
    seeds: string;
    rootSystem: string;
    lifespan: string;
    growthRate: "Slow" | "Moderate" | "Fast";
  };
  growingGuide: {
    sunlight: string;
    watering: string;
    soilType: string;
    soilPh: string;
    temperatureRange: string;
    humidity: string;
    fertilizer: string;
    propagation: string[];
    plantingSeason: string;
    potOrGardenRequirements: string;
    pruning: string;
    repotting?: string;
    commonMistakes: string[];
  };
  uses: {
    ornamental?: string;
    culinary?: string;
    medicinal?: MedicinalProfile;
    fragranceAndCosmetics?: string;
    industrialOrTimber?: string;
    culturalSignificance?: string;
    environmental?: string;
  };
  toxicity: {
    severity: "Non-toxic" | "Mildly toxic" | "Moderately toxic" | "Highly toxic";
    toxicParts: string;
    humans: string;
    catsAndDogs: string;
    skinIrritation: string;
    safeHandling: string;
  };
  ecologicalImportance: {
    pollinators: string;
    wildlifeInteractions: string;
    environmentalBenefits: string;
    conservationStatus: string;
  };
  interestingFacts: string[];
  references: BotanicalReference[];
}

export interface EnrichedBotanicalSpecies extends BotanicalSpecies {
  images: BotanicalImage[];
}

export type GlobalArchiveScope = "illustrated" | "registry" | "curated";

export interface WorldFloraDivision {
  id: string;
  label: string;
  scientificGroup: string;
  count: number;
}

export interface WorldFloraCatalogItem {
  id: string;
  sourceArchive: "curated" | "inaturalist" | "gbif";
  curatedId?: string;
  commonName: string;
  scientificName: string;
  authorship?: string;
  division: string;
  family: string;
  genus?: string;
  order?: string;
  phylum?: string;
  description: string;
  nativeSummary?: string;
  image?: BotanicalImage;
  observationsCount?: number;
  linkedGardenSpeciesId?: string;
  toxicitySeverity?: BotanicalSpecies["toxicity"]["severity"];
}

export interface WorldFloraQueryResult {
  scope: GlobalArchiveScope;
  division: string;
  items: WorldFloraCatalogItem[];
  total: number;
  browsableTotal: number;
  page: number;
  limit: number;
  totalPages: number;
  browsableTotalPages: number;
  notice?: string;
}

export interface WorldFloraSpeciesDetail {
  id: string;
  sourceArchive: "curated" | "inaturalist" | "gbif";
  curatedSpecies?: EnrichedBotanicalSpecies;
  commonName: string;
  scientificName: string;
  acceptedScientificName: string;
  authorship?: string;
  taxonomicStatus?: string;
  synonyms: string[];
  division: string;
  plantType: string;
  taxonomy: {
    kingdom: string;
    phylum?: string;
    className?: string;
    order: string;
    family: string;
    genus: string;
    species: string;
  };
  description: string;
  images: BotanicalImage[];
  distributionAreas: string[];
  conservationStatus?: string;
  observationsCount?: number;
  wikipediaUrl?: string;
  gbifKey?: number;
  inatId?: number;
  references: BotanicalReference[];
  monograph?: EnrichedBotanicalSpecies;
}

export interface BotanicalSuggestion {
  id: string;
  commonName: string;
  scientificName: string;
  family: string;
  division: string;
  sourceArchive: "curated" | "inaturalist" | "gbif";
  thumbUrl?: string;
}

export interface VisualSearchMatch {
  id: string;
  sourceArchive: "curated" | "inaturalist";
  commonName: string;
  scientificName: string;
  family: string;
  division: string;
  description: string;
  similarityScore: number;
  relevanceLabel?: "Strong Visual Match" | "Moderate Match" | "Low Confidence";
  matchedImageCount?: number;
  matchReasons: string[];
  image?: BotanicalImage;
}

export interface VisualImageAnalysisSummary {
  dominantColorLabel: string;
  paletteHex: string[];
  detectedHueFamily: string;
  foliageRatio: number;
  floralAccentRatio: number;
  isBotanicalMatch?: boolean;
  visualAssessment?: string;
  modelId?: string;
  detectedForm?: string;
  botanicalConfidence?: number;
}


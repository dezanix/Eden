export type Rarity = "common" | "rare" | "legendary";

export interface PlantDef {
  id: string;
  name: string;
  category: "Flowers" | "Trees" | "Shrubs" | "Herbs" | "Succulents" | "Seasonal" | "Rare";
  rarity: Rarity;
  growthDurationMs: number;
  waterRequirement: "low" | "moderate" | "high";
  sunlight: "low" | "moderate" | "high";
  description: string;
  petal: string;
  leaf: string;
  stem: string;
  unlock: boolean;
}

export const PLANTS: PlantDef[] = [
  {
    id: "lumina-moss",
    name: "Lumina Moss",
    category: "Succulents",
    rarity: "common",
    growthDurationMs: 86_400_000 * 6,
    waterRequirement: "low",
    sunlight: "low",
    description: "A quiet moss that gathers amber light and blooms once a season.",
    petal: "#d7e8d5",
    leaf: "#3e8b65",
    stem: "#2f7150",
    unlock: true,
  },
  {
    id: "verdigris-foxglove",
    name: "Verdigris Foxglove",
    category: "Flowers",
    rarity: "rare",
    growthDurationMs: 86_400_000 * 12,
    waterRequirement: "moderate",
    sunlight: "high",
    description: "A shy tall flower that opens only for the brightest afternoons.",
    petal: "#57a376",
    leaf: "#102b20",
    stem: "#176b4d",
    unlock: true,
  },
  {
    id: "whispering-birch",
    name: "Whispering Birch",
    category: "Trees",
    rarity: "common",
    growthDurationMs: 86_400_000 * 30,
    waterRequirement: "moderate",
    sunlight: "high",
    description: "Silver barked tree that rustles gently in the high wind.",
    petal: "#b9d4c0",
    leaf: "#3e8b65",
    stem: "#5c7157",
    unlock: true,
  },
  {
    id: "ember-root",
    name: "Ember Root",
    category: "Rare",
    rarity: "legendary",
    growthDurationMs: 86_400_000 * 60,
    waterRequirement: "high",
    sunlight: "high",
    description: "A rare tuber that sleeps through winter and erupts in summer flame.",
    petal: "#c7b77a",
    leaf: "#176b4d",
    stem: "#102b20",
    unlock: false,
  },
];

export const PLANT_CATEGORIES = [
  "All",
  "Flowers",
  "Trees",
  "Shrubs",
  "Herbs",
  "Succulents",
  "Seasonal",
  "Rare",
] as const;

export const PLANT_SORTS = ["growth", "name", "rarity"] as const;

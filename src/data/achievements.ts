export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon key handled by caller
  check: (ctx: AchievementContext) => boolean;
}

export interface AchievementContext {
  placedCount: number;
  plantedCount: number;
  bloomedCount: number;
  wateredCount: number;
  rarePlanted: boolean;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: "first-seed",
    title: "First Seed",
    description: "Place your first object in the garden.",
    icon: "sprout",
    check: (c) => c.placedCount >= 1,
  },
  {
    id: "green-thumb",
    title: "Green Thumb",
    description: "Water a plant and watch it respond.",
    icon: "droplet",
    check: (c) => c.wateredCount >= 1,
  },
  {
    id: "botanical-explorer",
    title: "Botanical Explorer",
    description: "Place three garden objects.",
    icon: "compass",
    check: (c) => c.placedCount >= 3,
  },
  {
    id: "garden-architect",
    title: "Garden Architect",
    description: "Place eight or more garden objects.",
    icon: "layout",
    check: (c) => c.placedCount >= 8,
  },
  {
    id: "first-bloom",
    title: "First Bloom",
    description: "Collect your first blooming flower.",
    icon: "flower",
    check: (c) => c.bloomedCount >= 1,
  },
  {
    id: "rare-collector",
    title: "Rare Collector",
    description: "Plant a rare or legendary specimen.",
    icon: "gem",
    check: (c) => c.rarePlanted,
  },
];

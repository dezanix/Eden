import { z } from "zod";

export const ID_REGEX = /^[a-zA-Z0-9_-]+$/;
export const idSchema = z.string().min(1).max(128).regex(ID_REGEX, "Invalid identifier format");

export const pvzSavePayloadSchema = z.object({
  currentLevel: z.number().int().min(1).max(6),
  highestUnlockedLevel: z.number().int().min(1).max(6),
  levelsCompleted: z.array(z.number().int().min(1).max(6)).max(12),
  highScore: z.number().int().min(0).max(100_000_000),
  totalZombiesDefeated: z.number().int().min(0).max(100_000_000),
  totalSunCollected: z.number().int().min(0).max(100_000_000),
  totalGamesPlayed: z.number().int().min(0).max(1_000_000),
  totalPlantsPlaced: z.number().int().min(0).max(10_000_000),
  achievements: z.array(idSchema.max(64)).max(32),
  soundMuted: z.boolean(),
  updatedAt: z.number().int().min(0),
});

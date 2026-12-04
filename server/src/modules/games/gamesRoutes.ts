import { Router } from "express";
import type { RequestHandler } from "express";
import { PLANT_CARDS, PVZ_ACHIEVEMENTS, PVZ_LEVELS } from "../../../../src/games/pvz/types.ts";
import { mutationRateLimiter } from "../../middleware/rateLimit.ts";
import { ValidationError } from "../../utils/errors.ts";
import { pvzSavePayloadSchema } from "../../validators/schemas.ts";

export function createGamesRouter(requireAuth: RequestHandler) {
  const router = Router();

  router.get("/games/pvz/catalog", (_req, res) => {
    res.json({
      title: "Plants vs. Zombies",
      engine: "eden-original-canvas-v1",
      stages: PVZ_LEVELS.map((lvl) => ({
        id: lvl.id,
        name: lvl.name,
        subtitle: lvl.subtitle,
        atmosphere: lvl.atmosphere,
        startingSun: lvl.startingSun,
        totalWaves: lvl.waves.length,
        endless: Boolean(lvl.endless),
        freePlay: Boolean(lvl.freePlay),
        rewardUnlock: lvl.rewardUnlock,
      })),
      plants: PLANT_CARDS.map((card) => ({
        id: card.id,
        name: card.name,
        cost: card.cost,
        cooldownSec: card.cooldownSec,
        maxHp: card.maxHp,
        unlockLevel: card.unlockLevel,
        summary: card.summary,
        accentColor: card.accentColor,
      })),
      achievements: PVZ_ACHIEVEMENTS.map((a) => ({
        id: a.id,
        title: a.title,
        description: a.description,
      })),
    });
  });

  router.post("/games/pvz/validate-save", mutationRateLimiter, requireAuth, (req, res, next) => {
    try {
      const parsed = pvzSavePayloadSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new ValidationError("Invalid PvZ save payload", parsed.error.flatten());
      }

      const data = parsed.data;
      const sanitizedLevelsCompleted = Array.from(new Set(data.levelsCompleted))
        .filter((id) => id >= 1 && id <= PVZ_LEVELS.length)
        .sort((a, b) => a - b);

      const validAchievementIds = new Set(PVZ_ACHIEVEMENTS.map((a) => a.id));
      const sanitizedAchievements = Array.from(new Set(data.achievements)).filter((id) =>
        validAchievementIds.has(id),
      );

      res.json({
        valid: true,
        uid: req.authUser!.uid,
        sanitized: {
          ...data,
          levelsCompleted: sanitizedLevelsCompleted,
          achievements: sanitizedAchievements,
        },
      });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

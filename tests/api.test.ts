import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../server/src/app.ts";

const mockUsers: Record<string, { uid: string; email: string; name: string; emailVerified: boolean }> = {
  "token-user-a": { uid: "user-a", email: "alice@eden.test", name: "Alice", emailVerified: true },
};

const app = createApp({
  tokenVerifier: async (token) => {
    const user = mockUsers[token];
    if (!user) throw new Error("Invalid token");
    return user;
  },
});

describe("EDEN Backend REST API Integration Suite", () => {
  it("serves health check, PvZ catalog, and Botanical Library endpoints", async () => {
    const health = await request(app).get("/api/health");
    expect(health.status).toBe(200);
    expect(health.body.status).toBe("ok");

    const catalog = await request(app).get("/api/games/pvz/catalog");
    expect(catalog.status).toBe(200);
    expect(catalog.body.title).toBe("Plants vs. Zombies");
    expect(catalog.body.stages.length).toBe(6);
    expect(catalog.body.stages[5].freePlay).toBe(true);
    expect(catalog.body.plants.length).toBe(11);

    const categories = await request(app).get("/api/library/categories");
    expect(categories.status).toBe(200);
    expect(categories.body.totalSpecies).toBeGreaterThan(0);

    const worldOverview = await request(app).get("/api/library/world/overview");
    expect(worldOverview.status).toBe(200);
    expect(worldOverview.body.totalDocumentedSpecies).toBeGreaterThan(400_000);
  });

  it("validates authenticated PvZ save payloads and rejects unauthenticated or malformed submissions", async () => {
    const unauth = await request(app).post("/api/games/pvz/validate-save").send({});
    expect(unauth.status).toBe(401);

    const invalid = await request(app)
      .post("/api/games/pvz/validate-save")
      .set("Authorization", "Bearer token-user-a")
      .send({ currentLevel: 99 });
    expect(invalid.status).toBe(400);

    const valid = await request(app)
      .post("/api/games/pvz/validate-save")
      .set("Authorization", "Bearer token-user-a")
      .send({
        currentLevel: 2,
        highestUnlockedLevel: 3,
        levelsCompleted: [2, 1, 2],
        highScore: 1850,
        totalZombiesDefeated: 42,
        totalSunCollected: 950,
        totalGamesPlayed: 4,
        totalPlantsPlaced: 28,
        achievements: ["first-sprout", "unknown-id", "morning-victory"],
        soundMuted: false,
        updatedAt: Date.now(),
      });
    expect(valid.status).toBe(200);
    expect(valid.body.valid).toBe(true);
    expect(valid.body.sanitized.levelsCompleted).toEqual([1, 2]);
    expect(valid.body.sanitized.achievements).toEqual(["first-sprout", "morning-victory"]);
  });

  it("returns 404 for removed legacy garden endpoints and unknown routes", async () => {
    const legacy = await request(app).get("/api/gardens");
    expect(legacy.status).toBe(404);

    const unknown = await request(app).get("/api/nonexistent-endpoint");
    expect(unknown.status).toBe(404);
  });
});

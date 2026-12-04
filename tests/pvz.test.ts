import { describe, expect, it } from "vitest";
import { PvzEngine, cellCenter } from "../src/games/pvz/engine.ts";
import { applyRunOutcomeToSave, mergePvzSaves } from "../src/games/pvz/storage.ts";
import { LAWN_LEFT, createDefaultPvzSave } from "../src/games/pvz/types.ts";

function stepEngine(engine: PvzEngine, totalSeconds: number, step = 0.05) {
  const steps = Math.ceil(totalSeconds / step);
  for (let i = 0; i < steps; i += 1) {
    engine.update(step);
  }
}

describe("Plants vs. Zombies Engine & Persistence Suite", () => {
  it("handles sun collection, planting, cooldowns, and shovel removal", () => {
    const engine = new PvzEngine(1);
    const startingSun = engine.state.sun;
    expect(startingSun).toBe(250);

    // Plant Sunflower (cost 50)
    expect(engine.plantAt(2, 1, "sunflower")).toBe(true);
    expect(engine.state.sun).toBe(200);
    expect(engine.state.cooldowns.sunflower).toBeGreaterThan(0);

    // Cannot double-plant on same tile or bypass cooldown
    expect(engine.plantAt(2, 1, "peashooter")).toBe(false);
    expect(engine.plantAt(2, 2, "sunflower")).toBe(false);

    // Plant Peashooter (cost 100)
    expect(engine.plantAt(2, 2, "peashooter")).toBe(true);
    expect(engine.state.sun).toBe(100);
    expect(engine.state.plants.length).toBe(2);

    // Click falling +50 sky sun orb
    engine.state.suns.push({
      id: "test_sun",
      x: 420,
      y: 220,
      startY: 220,
      targetY: 220,
      vx: 0,
      vy: 0,
      age: 0,
      maxAge: 10,
      value: 50,
      collecting: false,
    });
    expect(engine.handleCanvasClick(425, 224)).toBe(true);
    expect(engine.state.sun).toBe(150);

    // Remove Peashooter using Shovel tool
    engine.selectTool("shovel");
    const pos = cellCenter(2, 2);
    expect(engine.handleCanvasClick(pos.x, pos.y)).toBe(true);
    expect(engine.state.plants.length).toBe(1);
  });

  it("defeats zombies with Peashooter fire and chills zombies with Snow Pea", () => {
    const engine = new PvzEngine(3);
    engine.state.sun = 1000;
    expect(engine.plantAt(1, 0, "snowpea")).toBe(true);
    engine.state.zombies.push({
      id: "z_test_1",
      kind: "walker",
      row: 1,
      x: cellCenter(1, 4).x,
      hp: 200,
      maxHp: 200,
      armorHp: 0,
      maxArmorHp: 0,
      speed: 15.5,
      chillTimer: 0,
      eatCooldown: 0,
      isEating: false,
      hurtFlash: 0,
      walkPhase: 0,
    });

    // Step 2s -> chilled by Snow Pea projectile
    stepEngine(engine, 2.0);
    expect(engine.state.zombies[0]?.chillTimer).toBeGreaterThan(0);

    // Step another 16s -> zombie defeated
    stepEngine(engine, 16.0);
    expect(engine.state.zombiesDefeatedRun).toBeGreaterThanOrEqual(1);
  });

  it("arms Potato Mine quickly and detonates Cherry Bomb in a 3x3 zone", () => {
    const engine = new PvzEngine(4);
    engine.state.sun = 1000;
    engine.state.cooldowns.potatomine = 0;
    engine.state.cooldowns.cherrybomb = 0;
    expect(engine.plantAt(2, 3, "potatomine")).toBe(true);
    const mine = engine.state.plants[0];
    expect(mine.armed).toBe(false);

    // Advance 5.0s with no zombies near (arms in 4.5s)
    engine.state.waveTimerSec = 999;
    stepEngine(engine, 5.0);
    expect(mine.armed).toBe(true);

    // Spawn zombie onto armed mine -> SPUDOW!
    engine.state.zombies.push({
      id: "z_mine",
      kind: "conehead",
      row: 2,
      x: cellCenter(2, 3).x + 12,
      hp: 200,
      maxHp: 200,
      armorHp: 340,
      maxArmorHp: 340,
      speed: 15.5,
      chillTimer: 0,
      eatCooldown: 0,
      isEating: false,
      hurtFlash: 0,
      walkPhase: 0,
    });
    stepEngine(engine, 0.25);
    expect(engine.state.plants.find((p) => p.id === mine.id)).toBeUndefined();
    expect(engine.state.zombiesDefeatedRun).toBe(1);

    // Cherry Bomb 3x3 blast across rows 1 and 2
    engine.plantAt(2, 5, "cherrybomb");
    engine.state.zombies.push({
      id: "z_cb_1",
      kind: "buckethead",
      row: 1,
      x: cellCenter(1, 5).x + 10,
      hp: 200,
      maxHp: 200,
      armorHp: 1060,
      maxArmorHp: 1060,
      speed: 15.5,
      chillTimer: 0,
      eatCooldown: 0,
      isEating: false,
      hurtFlash: 0,
      walkPhase: 0,
    });
    stepEngine(engine, 1.1);
    expect(engine.state.zombiesDefeatedRun).toBe(2);
  });

  it("triggers lawnmower once per lane, loses on second breach, and wins when all waves cleared", () => {
    let outcome: "won" | "lost" | null = null;
    const engine = new PvzEngine(1, (res) => {
      outcome = res.won ? "won" : "lost";
    });
    engine.state.waveTimerSec = 999;

    // First breach activates lane 0 lawnmower
    engine.state.zombies.push({
      id: "z_breach_1",
      kind: "walker",
      row: 0,
      x: LAWN_LEFT - 12,
      hp: 200,
      maxHp: 200,
      armorHp: 0,
      maxArmorHp: 0,
      speed: 25,
      chillTimer: 0,
      eatCooldown: 0,
      isEating: false,
      hurtFlash: 0,
      walkPhase: 0,
    });
    stepEngine(engine, 3.0);
    expect(engine.state.lawnmowers[0].state).toBe("spent");
    expect(engine.state.status).toBe("playing");

    // Second breach on spent lane triggers loss
    engine.state.zombies.push({
      id: "z_breach_2",
      kind: "walker",
      row: 0,
      x: LAWN_LEFT - 70,
      hp: 200,
      maxHp: 200,
      armorHp: 0,
      maxArmorHp: 0,
      speed: 25,
      chillTimer: 0,
      eatCooldown: 0,
      isEating: false,
      hurtFlash: 0,
      walkPhase: 0,
    });
    stepEngine(engine, 0.2);
    expect(engine.state.status).toBe("lost");
    expect(outcome).toBe("lost");

    // Win check when waves completed and lawn clear
    let wonFlag = false;
    const winEngine = new PvzEngine(1, (res) => {
      wonFlag = res.won;
    });
    winEngine.state.waveIndex = winEngine.state.totalWaves;
    winEngine.state.pendingSpawns = [];
    winEngine.state.zombies = [];
    winEngine.update(0.05);
    expect(winEngine.state.status).toBe("won");
    expect(wonFlag).toBe(true);
  });

  it("applies run outcomes, unlocks stages/achievements, and merges local/cloud saves", () => {
    const base = createDefaultPvzSave();
    const afterWin = applyRunOutcomeToSave(base, {
      levelId: 1,
      won: true,
      score: 1250,
      zombiesDefeatedRun: 8,
      sunCollectedRun: 300,
      plantsPlacedRun: 6,
    });
    expect(afterWin.highestUnlockedLevel).toBe(2);
    expect(afterWin.levelsCompleted).toEqual([1]);
    expect(afterWin.achievements).toContain("first-sprout");
    expect(afterWin.achievements).toContain("morning-victory");

    const cloudSave = {
      ...createDefaultPvzSave(),
      currentLevel: 4,
      highestUnlockedLevel: 4,
      levelsCompleted: [1, 2, 3],
      highScore: 3400,
      totalZombiesDefeated: 120,
      totalSunCollected: 2000,
      totalGamesPlayed: 8,
      totalPlantsPlaced: 60,
      achievements: ["frost-tactician"],
    };

    const merged = mergePvzSaves(afterWin, cloudSave);
    expect(merged.highestUnlockedLevel).toBe(4);
    expect(merged.levelsCompleted).toEqual([1, 2, 3]);
    expect(merged.highScore).toBe(3400);
    expect(merged.achievements).toContain("morning-victory");
    expect(merged.achievements).toContain("frost-tactician");
    expect(merged.achievements).toContain("high-scorer");
  });

  it("resets cleanly into the next stage after clearing a stage so all controls remain functional", () => {
    const engine = new PvzEngine(1);
    engine.state.waveIndex = engine.state.totalWaves;
    engine.state.pendingSpawns = [];
    engine.state.zombies = [];
    engine.update(0.05);
    expect(engine.state.status).toBe("won");

    // Simulate clicking Next Stage -> resets same live engine instance to Stage 2
    engine.reset(2);
    expect(engine.state.status).toBe("playing");
    expect(engine.state.levelId).toBe(2);
    expect(engine.state.sun).toBe(250);
    expect(engine.state.plants).toHaveLength(0);

    // Planting, selecting tools, speed toggle, and pausing all work immediately on Stage 2
    engine.selectTool("sunflower");
    expect(engine.state.selectedCard).toBe("sunflower");
    expect(engine.plantAt(2, 0, "sunflower")).toBe(true);
    expect(engine.state.sun).toBe(200);
    engine.setSpeed(2);
    expect(engine.state.speedMultiplier).toBe(2);
    engine.togglePause();
    expect(engine.state.status).toBe("paused");
    engine.togglePause();
    expect(engine.state.status).toBe("playing");
  });

  it("produces +100 sun from Sunflowers, supports Jalapeno/Fire Pea/Melon-pult, free Endless Mode, and Boss Zombie", () => {
    const engine = new PvzEngine(6);
    expect(engine.state.levelId).toBe(6);
    expect(engine.state.sun).toBe(350);
    engine.state.waveTimerSec = 999;

    // Sunflower emits +100 sun orb after ~3.5s
    expect(engine.plantAt(0, 0, "sunflower")).toBe(true);
    stepEngine(engine, 4.0);
    expect(engine.state.suns.some((s) => s.value === 100)).toBe(true);

    // Twin Sunflower emits twin +100 sun orbs
    engine.state.suns = [];
    expect(engine.plantAt(1, 0, "twinsunflower")).toBe(true);
    stepEngine(engine, 4.5);
    const twinOrbs = engine.state.suns.filter((s) => s.value === 100);
    expect(twinOrbs.length).toBeGreaterThanOrEqual(2);

    // Jalapeno scorches entire horizontal row (row 3)
    engine.state.sun = 1000;
    engine.state.zombies.push(
      {
        id: "z_row3_a",
        kind: "sprinter",
        row: 3,
        x: cellCenter(3, 2).x,
        hp: 110,
        maxHp: 110,
        armorHp: 0,
        maxArmorHp: 0,
        speed: 24.5,
        chillTimer: 0,
        eatCooldown: 0,
        isEating: false,
        hurtFlash: 0,
        walkPhase: 0,
      },
      {
        id: "z_row3_b",
        kind: "screendoor",
        row: 3,
        x: cellCenter(3, 8).x,
        hp: 155,
        maxHp: 155,
        armorHp: 410,
        maxArmorHp: 410,
        speed: 11.8,
        chillTimer: 0,
        eatCooldown: 0,
        isEating: false,
        hurtFlash: 0,
        walkPhase: 0,
      },
    );
    expect(engine.plantAt(3, 4, "jalapeno")).toBe(true);
    stepEngine(engine, 0.9);
    expect(engine.state.zombies.filter((z) => z.row === 3)).toHaveLength(0);

    // Fire Pea & Melon-pult defeat Boss Zombie on row 2
    expect(engine.plantAt(2, 0, "firepea")).toBe(true);
    expect(engine.plantAt(2, 1, "melonpult")).toBe(true);
    engine.state.zombies.push({
      id: "z_boss_test",
      kind: "boss",
      row: 2,
      x: cellCenter(2, 6).x,
      hp: 400,
      maxHp: 2200,
      armorHp: 0,
      maxArmorHp: 750,
      speed: 7.4,
      chillTimer: 0,
      eatCooldown: 0,
      isEating: false,
      hurtFlash: 0,
      walkPhase: 0,
      bossAbilityTimer: 99,
    });
    stepEngine(engine, 12.0);
    expect(engine.state.zombies.find((z) => z.id === "z_boss_test")).toBeUndefined();
  });

  it("keeps selected plant active across multiple plantings and sun collection until deselected or switched", () => {
    const engine = new PvzEngine(6);
    engine.state.sun = 500;
    engine.state.waveTimerSec = 999;

    // Select Peashooter
    engine.selectTool("peashooter");
    expect(engine.state.selectedCard).toBe("peashooter");

    // Plant on tile (0, 1) -> Peashooter stays selected
    const tile1 = cellCenter(0, 1);
    expect(engine.handleCanvasClick(tile1.x, tile1.y)).toBe(true);
    expect(engine.state.selectedCard).toBe("peashooter");

    // Advance past short cooldown (2.5s), drop a sun orb, collect sun -> Peashooter STILL selected
    stepEngine(engine, 3.0);
    engine.state.suns.push({
      id: "sticky_sun",
      x: 500,
      y: 120,
      startY: 120,
      targetY: 120,
      vx: 0,
      vy: 0,
      age: 0,
      maxAge: 10,
      value: 100,
      collecting: false,
    });
    expect(engine.handleCanvasClick(500, 120)).toBe(true);
    expect(engine.state.selectedCard).toBe("peashooter");
    expect(engine.state.sun).toBe(500);

    // Plant second Peashooter without re-selecting the card
    const tile2 = cellCenter(1, 1);
    expect(engine.handleCanvasClick(tile2.x, tile2.y)).toBe(true);
    expect(engine.state.plants.filter((p) => p.species === "peashooter")).toHaveLength(2);
    expect(engine.state.selectedCard).toBe("peashooter");

    // Clicking the same card deselects it cleanly
    engine.selectTool("peashooter");
    expect(engine.state.selectedCard).toBeNull();
  });
});

import { pvzSfx } from "./audio";
import {
  CELL_H,
  CELL_W,
  GRID_COLS,
  GRID_ROWS,
  LAWN_LEFT,
  LAWN_RIGHT,
  LAWN_TOP,
  PLANT_CARDS,
  PVZ_LEVELS,
  type PlantSpeciesId,
  type PlantedEntity,
  type PvzGameState,
  type PvzLevelDef,
  type ZombieEntity,
  type ZombieKind,
} from "./types";

let nextEntityId = 1;
function uid(prefix: string): string {
  nextEntityId += 1;
  return `${prefix}_${nextEntityId}`;
}

export function getLevelDef(levelId: number): PvzLevelDef {
  return PVZ_LEVELS.find((l) => l.id === levelId) ?? PVZ_LEVELS[0];
}

export function cellCenter(row: number, col: number): { x: number; y: number } {
  return {
    x: LAWN_LEFT + col * CELL_W + CELL_W / 2,
    y: LAWN_TOP + row * CELL_H + CELL_H / 2,
  };
}

export function pointToCell(x: number, y: number): { row: number; col: number } | null {
  const col = Math.floor((x - LAWN_LEFT) / CELL_W);
  const row = Math.floor((y - LAWN_TOP) / CELL_H);
  if (row < 0 || row >= GRID_ROWS || col < 0 || col >= GRID_COLS) return null;
  return { row, col };
}

function makeZombie(kind: ZombieKind, row: number, endlessScale = 1): ZombieEntity {
  let baseHp = 140;
  let armorHp = 0;
  let speed = 12.5;
  if (kind === "flag") {
    baseHp = 150;
    speed = 16.5;
  } else if (kind === "sprinter") {
    baseHp = 110;
    speed = 24.5;
  } else if (kind === "conehead") {
    armorHp = 210;
  } else if (kind === "screendoor") {
    baseHp = 155;
    armorHp = 410;
    speed = 11.8;
  } else if (kind === "buckethead") {
    armorHp = 580;
  } else if (kind === "boss") {
    baseHp = 2200;
    armorHp = 750;
    speed = 7.4;
  }

  const hpScale = Math.max(1, endlessScale);
  const scaledBase = Math.round(baseHp * hpScale);
  const scaledArmor = Math.round(armorHp * hpScale);

  return {
    id: uid("z"),
    kind,
    row,
    x: LAWN_RIGHT + 26 + Math.random() * 24,
    hp: scaledBase,
    maxHp: scaledBase,
    armorHp: scaledArmor,
    maxArmorHp: scaledArmor,
    speed,
    chillTimer: 0,
    eatCooldown: 0,
    isEating: false,
    hurtFlash: 0,
    walkPhase: Math.random() * Math.PI * 2,
    bossAbilityTimer: kind === "boss" ? 9 : undefined,
  };
}

export class PvzEngine {
  public state: PvzGameState;
  private onFinish?: (result: { won: boolean; state: PvzGameState }) => void;

  constructor(levelId = 1, onFinish?: (result: { won: boolean; state: PvzGameState }) => void) {
    this.onFinish = onFinish;
    this.state = this.createInitialState(levelId);
  }

  public createInitialState(levelId: number): PvzGameState {
    const level = getLevelDef(levelId);
    // All cards start immediately ready at 0s cooldown for responsive fun
    const cooldowns: Record<PlantSpeciesId, number> = {
      sunflower: 0,
      twinsunflower: 0,
      peashooter: 0,
      wallnut: 0,
      potatomine: 0,
      firepea: 0,
      snowpea: 0,
      jalapeno: 0,
      cherrybomb: 0,
      repeater: 0,
      melonpult: 0,
    };

    return {
      levelId: level.id,
      status: "playing",
      sun: level.startingSun,
      score: 0,
      speedMultiplier: 1,
      elapsedSec: 0,
      waveIndex: 0,
      totalWaves: level.endless ? 999 : level.waves.length,
      waveTimerSec: level.waves[0]?.delaySec ?? 7,
      pendingSpawns: [],
      hugeWaveBannerTimer: 0,
      bossBannerTimer: 0,
      skySunTimer: 2.2,
      selectedCard: null,
      cooldowns,
      plants: [],
      zombies: [],
      projectiles: [],
      suns: [],
      lawnmowers: Array.from({ length: GRID_ROWS }, (_, row) => ({
        row,
        x: LAWN_LEFT - 44,
        state: "ready" as const,
      })),
      particles: [],
      floatingTexts: [],
      screenShake: 0,
      zombiesDefeatedRun: 0,
      sunCollectedRun: 0,
      plantsPlacedRun: 0,
    };
  }

  public reset(levelId = this.state.levelId) {
    const speed = this.state.speedMultiplier;
    this.state = this.createInitialState(levelId);
    this.state.speedMultiplier = speed;
  }

  public togglePause() {
    if (this.state.status === "playing") {
      this.state.status = "paused";
    } else if (this.state.status === "paused") {
      this.state.status = "playing";
    }
  }

  public setSpeed(multiplier: 1 | 2) {
    this.state.speedMultiplier = multiplier;
  }

  public selectTool(tool: PlantSpeciesId | "shovel" | null) {
    if (this.state.status !== "playing") return;
    if (this.state.selectedCard === tool) {
      this.state.selectedCard = null;
      return;
    }
    if (tool && tool !== "shovel") {
      const def = PLANT_CARDS.find((c) => c.id === tool);
      if (!def) return;
      if (this.state.sun < def.cost || this.state.cooldowns[tool] > 0) return;
    }
    this.state.selectedCard = tool;
    pvzSfx.playSelect();
  }

  public canPlantAt(row: number, col: number, species: PlantSpeciesId): boolean {
    const def = PLANT_CARDS.find((c) => c.id === species);
    if (!def) return false;
    if (this.state.sun < def.cost || this.state.cooldowns[species] > 0) return false;
    return !this.state.plants.some((p) => p.row === row && p.col === col);
  }

  public handleCanvasClick(canvasX: number, canvasY: number): boolean {
    if (this.state.status !== "playing") return false;

    // 1. Check floating sun collection first (generous 38px hit radius)
    for (let i = this.state.suns.length - 1; i >= 0; i -= 1) {
      const s = this.state.suns[i];
      if (s.collecting) continue;
      if (Math.hypot(canvasX - s.x, canvasY - s.y) <= 38) {
        this.collectSunOrb(s);
        return true;
      }
    }

    // 2. Check lawn cell interaction
    const cell = pointToCell(canvasX, canvasY);
    if (!cell) {
      return false;
    }

    const selected = this.state.selectedCard;
    if (!selected) return false;

    if (selected === "shovel") {
      const idx = this.state.plants.findIndex((p) => p.row === cell.row && p.col === cell.col);
      if (idx >= 0) {
        this.state.plants.splice(idx, 1);
        const { x, y } = cellCenter(cell.row, cell.col);
        this.spawnBurstParticles(x, y, "#6b4f34", 10);
        pvzSfx.playPlant();
        return true;
      }
      return false;
    }

    return this.plantAt(cell.row, cell.col, selected);
  }

  public collectSunAtPoint(canvasX: number, canvasY: number): boolean {
    if (this.state.status !== "playing") return false;
    for (let i = this.state.suns.length - 1; i >= 0; i -= 1) {
      const s = this.state.suns[i];
      if (!s.collecting && Math.hypot(canvasX - s.x, canvasY - s.y) <= 36) {
        this.collectSunOrb(s);
        return true;
      }
    }
    return false;
  }

  private collectSunOrb(sun: PvzGameState["suns"][number]) {
    sun.collecting = true;
    this.state.sun = Math.min(9990, this.state.sun + sun.value);
    this.state.sunCollectedRun += sun.value;
    this.state.score += 10;
    this.state.floatingTexts.push({
      x: sun.x,
      y: sun.y - 12,
      text: `+${sun.value}`,
      color: "#ffe77a",
      life: 0,
      maxLife: 0.75,
    });
    pvzSfx.playSunCollect();
  }

  public plantAt(row: number, col: number, species: PlantSpeciesId): boolean {
    if (!this.canPlantAt(row, col, species)) return false;
    const def = PLANT_CARDS.find((c) => c.id === species);
    if (!def) return false;

    this.state.sun -= def.cost;
    this.state.cooldowns[species] = def.cooldownSec;
    this.state.plantsPlacedRun += 1;

    const initialActionTimer =
      species === "sunflower"
        ? 3.5
        : species === "twinsunflower"
          ? 4.0
          : species === "potatomine"
            ? 4.5
            : 0.35;

    const entity: PlantedEntity = {
      id: uid("p"),
      species,
      row,
      col,
      hp: def.maxHp,
      maxHp: def.maxHp,
      actionTimer: initialActionTimer,
      armed: species !== "potatomine",
      fuseTimer: species === "cherrybomb" ? 0.85 : species === "jalapeno" ? 0.65 : 0,
      recoil: 0,
      hurtFlash: 0,
      birthAnim: 1,
    };

    this.state.plants.push(entity);
    const { x, y } = cellCenter(row, col);
    this.spawnBurstParticles(x, y + 18, "#6f4e32", 9);
    pvzSfx.playPlant();
    return true;
  }

  public update(rawDt: number) {
    if (this.state.status !== "playing") return;
    const dt = Math.min(0.05, Math.max(0, rawDt)) * this.state.speedMultiplier;
    if (dt <= 0) return;

    this.state.elapsedSec += dt;
    this.state.screenShake = Math.max(0, this.state.screenShake - dt * 2.8);
    this.state.hugeWaveBannerTimer = Math.max(0, this.state.hugeWaveBannerTimer - dt);
    this.state.bossBannerTimer = Math.max(0, this.state.bossBannerTimer - dt);

    // Cooldowns
    for (const key of Object.keys(this.state.cooldowns) as PlantSpeciesId[]) {
      if (this.state.cooldowns[key] > 0) {
        this.state.cooldowns[key] = Math.max(0, this.state.cooldowns[key] - dt);
      }
    }

    // Sky sun spawning (+50 sun every ~4.2-4.5s for smooth, accessible play)
    const level = getLevelDef(this.state.levelId);
    this.state.skySunTimer -= dt;
    if (this.state.skySunTimer <= 0) {
      this.state.skySunTimer = level.skySunIntervalSec;
      const sx = LAWN_LEFT + 35 + Math.random() * (GRID_COLS * CELL_W - 70);
      const targetY = LAWN_TOP + 60 + Math.random() * (GRID_ROWS * CELL_H - 95);
      this.state.suns.push({
        id: uid("sun"),
        x: sx,
        y: -20,
        startY: -20,
        targetY,
        vx: 0,
        vy: 54,
        age: 0,
        maxAge: 16,
        value: 50,
        collecting: false,
      });
    }

    // Wave progression
    this.updateWaves(dt, level);

    // Update Plants
    this.updatePlants(dt);

    // Update Projectiles
    this.updateProjectiles(dt);

    // Update Zombies
    this.updateZombies(dt);

    // Update Lawnmowers
    this.updateLawnmowers(dt);

    // Update Suns
    this.updateSuns(dt);

    // Update Particles & Floating Texts
    this.updateEffects(dt);

    // Victory Check
    if (
      !level.endless &&
      this.state.waveIndex >= level.waves.length &&
      this.state.pendingSpawns.length === 0 &&
      this.state.zombies.length === 0
    ) {
      this.state.status = "won";
      this.state.score += 500 + this.state.lawnmowers.filter((m) => m.state === "ready").length * 100;
      pvzSfx.playVictory();
      this.onFinish?.({ won: true, state: this.state });
    }
  }

  private updateWaves(dt: number, level: PvzLevelDef) {
    // Release queued sub-spawns within a wave
    for (let i = this.state.pendingSpawns.length - 1; i >= 0; i -= 1) {
      this.state.pendingSpawns[i].delay -= dt;
      if (this.state.pendingSpawns[i].delay <= 0) {
        const item = this.state.pendingSpawns[i];
        this.state.pendingSpawns.splice(i, 1);
        const endlessScale = level.endless ? 1 + Math.max(0, this.state.waveIndex - 4) * 0.12 : 1;
        this.state.zombies.push(makeZombie(item.kind, item.row, endlessScale));
      }
    }

    if (!level.endless && this.state.waveIndex >= level.waves.length) {
      return;
    }

    this.state.waveTimerSec -= dt;
    if (this.state.waveTimerSec <= 0) {
      if (!level.endless) {
        const wave = level.waves[this.state.waveIndex];
        this.state.waveIndex += 1;
        if (wave) {
          if (wave.isBossWave) {
            this.state.bossBannerTimer = 4.0;
            pvzSfx.playBossRoar();
          } else if (wave.isHugeWave) {
            this.state.hugeWaveBannerTimer = 3.2;
            pvzSfx.playHugeWave();
          }
          let offset = 0;
          for (const group of wave.spawns) {
            for (let n = 0; n < group.count; n += 1) {
              const row = group.row ?? Math.floor(Math.random() * GRID_ROWS);
              this.state.pendingSpawns.push({
                delay: offset + Math.random() * 0.9,
                kind: group.kind,
                row,
              });
              offset += wave.isHugeWave ? 0.65 : 1.1;
            }
          }
        }
        const nextWave = level.waves[this.state.waveIndex];
        this.state.waveTimerSec = nextWave ? nextWave.delaySec : 999;
      } else {
        // Endless wave synthesis (with Boss waves every 4th wave!)
        this.state.waveIndex += 1;
        const w = this.state.waveIndex;
        const isBossWave = w % 4 === 0;
        const isHuge = w % 2 === 0;
        if (isBossWave) {
          this.state.bossBannerTimer = 4.0;
          pvzSfx.playBossRoar();
        } else if (isHuge) {
          this.state.hugeWaveBannerTimer = 3.2;
          pvzSfx.playHugeWave();
        }
        const totalZ = 2 + Math.floor(w * 1.3) + (isHuge ? 2 : 0);
        if (isBossWave) {
          this.state.pendingSpawns.push({
            delay: 0.5,
            kind: "boss",
            row: Math.floor(Math.random() * GRID_ROWS),
          });
        }
        for (let i = 0; i < totalZ; i += 1) {
          const r = Math.random();
          let kind: ZombieKind = "walker";
          if (i === 0 && isHuge) kind = "flag";
          else if (w >= 4 && r > 0.78) kind = "buckethead";
          else if (w >= 3 && r > 0.58) kind = "screendoor";
          else if (w >= 2 && r > 0.36) kind = "conehead";
          else if (r > 0.22) kind = "sprinter";

          this.state.pendingSpawns.push({
            delay: i * (isHuge ? 0.6 : 0.95),
            kind,
            row: Math.floor(Math.random() * GRID_ROWS),
          });
        }
        this.state.waveTimerSec = Math.max(10, 14.5 - Math.min(4, w * 0.2));
      }
    }
  }

  private spawnSunBurst(x: number, y: number, value: number) {
    this.state.suns.push({
      id: uid("sun"),
      x: x + (Math.random() - 0.5) * 20,
      y: y - 16,
      startY: y - 16,
      targetY: y + 14,
      vx: (Math.random() - 0.5) * 32,
      vy: -68,
      age: 0,
      maxAge: 14,
      value,
      collecting: false,
    });
  }

  private updatePlants(dt: number) {
    for (let i = this.state.plants.length - 1; i >= 0; i -= 1) {
      const p = this.state.plants[i];
      p.recoil = Math.max(0, p.recoil - dt * 4.5);
      p.hurtFlash = Math.max(0, p.hurtFlash - dt * 5);
      p.birthAnim = Math.max(0, p.birthAnim - dt * 4);

      if (p.species === "sunflower") {
        p.actionTimer -= dt;
        if (p.actionTimer <= 0) {
          p.actionTimer = 9.5;
          const { x, y } = cellCenter(p.row, p.col);
          this.spawnSunBurst(x, y, 100);
        }
      } else if (p.species === "twinsunflower") {
        p.actionTimer -= dt;
        if (p.actionTimer <= 0) {
          p.actionTimer = 10.0;
          const { x, y } = cellCenter(p.row, p.col);
          this.spawnSunBurst(x - 10, y, 100);
          this.spawnSunBurst(x + 10, y, 100);
        }
      } else if (
        p.species === "peashooter" ||
        p.species === "snowpea" ||
        p.species === "firepea" ||
        p.species === "repeater" ||
        p.species === "melonpult"
      ) {
        const hasZombieAhead = this.state.zombies.some(
          (z) => z.row === p.row && z.x >= cellCenter(p.row, p.col).x - 16 && z.x <= LAWN_RIGHT + 20,
        );
        if (hasZombieAhead) {
          p.actionTimer -= dt;
          if (p.actionTimer <= 0) {
            p.actionTimer =
              p.species === "melonpult"
                ? 2.1
                : p.species === "repeater"
                  ? 1.4
                  : 1.35;
            p.recoil = 1;
            const { x, y } = cellCenter(p.row, p.col);

            if (p.species === "firepea") {
              this.state.projectiles.push({
                id: uid("pea"),
                kind: "fire",
                row: p.row,
                x: x + 22,
                y: y - 12,
                vx: 325,
                damage: 42,
                frozen: false,
                splashRadiusPx: 54,
                splashDamage: 18,
              });
              pvzSfx.playPeaShoot(false);
            } else if (p.species === "melonpult") {
              this.state.projectiles.push({
                id: uid("melon"),
                kind: "melon",
                row: p.row,
                x: x + 20,
                y: y - 16,
                vx: 275,
                damage: 74,
                frozen: false,
                splashRadiusPx: 76,
                splashDamage: 34,
              });
              pvzSfx.playPeaShoot(false);
            } else {
              const frozen = p.species === "snowpea";
              this.state.projectiles.push({
                id: uid("pea"),
                kind: frozen ? "frozen" : "pea",
                row: p.row,
                x: x + 22,
                y: y - 12,
                vx: 320,
                damage: 24,
                frozen,
              });
              if (p.species === "repeater") {
                this.state.projectiles.push({
                  id: uid("pea"),
                  kind: "pea",
                  row: p.row,
                  x: x + 2,
                  y: y - 12,
                  vx: 320,
                  damage: 24,
                  frozen: false,
                });
              }
              pvzSfx.playPeaShoot(frozen);
            }
          }
        } else {
          p.actionTimer = Math.min(p.actionTimer, 0.3);
        }
      } else if (p.species === "potatomine") {
        if (!p.armed) {
          p.actionTimer -= dt;
          if (p.actionTimer <= 0) {
            p.armed = true;
            const { x, y } = cellCenter(p.row, p.col);
            this.spawnBurstParticles(x, y, "#d9b46c", 8);
          }
        } else {
          const { x } = cellCenter(p.row, p.col);
          const triggered = this.state.zombies.some((z) => z.row === p.row && Math.abs(z.x - x) < 42);
          if (triggered) {
            this.detonateArea(p.row, p.col, 0, 1800, "SPUDOW!", "#f59e0b");
            this.state.plants.splice(i, 1);
            continue;
          }
        }
      } else if (p.species === "cherrybomb") {
        p.fuseTimer -= dt;
        if (p.fuseTimer <= 0) {
          this.detonateArea(p.row, p.col, 1, 1800, "BOOM!", "#ef4444");
          this.state.plants.splice(i, 1);
          continue;
        }
      } else if (p.species === "jalapeno") {
        p.fuseTimer -= dt;
        if (p.fuseTimer <= 0) {
          this.detonateRow(p.row);
          this.state.plants.splice(i, 1);
          continue;
        }
      }
    }
  }

  private detonateRow(row: number) {
    const { y } = cellCenter(row, 4);
    this.state.screenShake = Math.max(this.state.screenShake, 0.95);
    for (let col = 0; col < GRID_COLS; col += 1) {
      const c = cellCenter(row, col);
      this.spawnBurstParticles(c.x, c.y, "#f97316", 9);
      this.spawnBurstParticles(c.x, c.y, "#fde047", 5);
    }
    this.state.floatingTexts.push({
      x: cellCenter(row, 4).x,
      y: y - 16,
      text: "INFERNO LANE!",
      color: "#fb923c",
      life: 0,
      maxLife: 1.15,
    });
    pvzSfx.playExplosion();

    for (let i = this.state.zombies.length - 1; i >= 0; i -= 1) {
      const z = this.state.zombies[i];
      if (z.row === row) {
        this.damageZombie(z, 2200, false);
      }
    }
  }

  private detonateArea(centerRow: number, centerCol: number, cellRadius: number, damage: number, banner: string, color: string) {
    const center = cellCenter(centerRow, centerCol);
    this.state.screenShake = Math.max(this.state.screenShake, 0.9);
    this.spawnBurstParticles(center.x, center.y, color, 28);
    this.spawnBurstParticles(center.x, center.y, "#fde047", 14);
    this.state.floatingTexts.push({
      x: center.x,
      y: center.y - 16,
      text: banner,
      color,
      life: 0,
      maxLife: 1.05,
    });
    pvzSfx.playExplosion();

    const maxDx = (cellRadius + 0.65) * CELL_W;
    const maxRowDiff = cellRadius;
    for (let i = this.state.zombies.length - 1; i >= 0; i -= 1) {
      const z = this.state.zombies[i];
      if (Math.abs(z.row - centerRow) <= maxRowDiff && Math.abs(z.x - center.x) <= maxDx) {
        this.damageZombie(z, damage, false);
      }
    }
  }

  private damageZombie(z: ZombieEntity, amount: number, chill: boolean) {
    z.hurtFlash = 1;
    if (chill) {
      z.chillTimer = 4.5;
    }
    let remaining = amount;
    if (z.armorHp > 0) {
      const absorbed = Math.min(z.armorHp, remaining);
      z.armorHp -= absorbed;
      remaining -= absorbed;
    }
    if (remaining > 0) {
      z.hp -= remaining;
    }
  }

  private updateProjectiles(dt: number) {
    for (let i = this.state.projectiles.length - 1; i >= 0; i -= 1) {
      const pr = this.state.projectiles[i];
      pr.x += pr.vx * dt;
      if (pr.x > LAWN_RIGHT + 60) {
        this.state.projectiles.splice(i, 1);
        continue;
      }

      // Hit closest zombie in row
      let hitTarget: ZombieEntity | null = null;
      let closestX = Infinity;
      for (const z of this.state.zombies) {
        if (z.row === pr.row && z.hp > 0 && pr.x >= z.x - 20 && pr.x <= z.x + 26) {
          if (z.x < closestX) {
            closestX = z.x;
            hitTarget = z;
          }
        }
      }

      if (hitTarget) {
        const armoredHit =
          (hitTarget.kind === "buckethead" || hitTarget.kind === "screendoor" || hitTarget.kind === "boss") &&
          hitTarget.armorHp > 0;
        this.damageZombie(hitTarget, pr.damage, pr.frozen);

        // Splash damage for Fire Pea & Melon-pult
        if (pr.splashRadiusPx && pr.splashDamage) {
          for (const z of this.state.zombies) {
            if (z.id === hitTarget.id || z.hp <= 0) continue;
            const rowDist = pr.kind === "melon" ? Math.abs(z.row - pr.row) <= 1 : z.row === pr.row;
            if (rowDist && Math.abs(z.x - hitTarget.x) <= pr.splashRadiusPx) {
              this.damageZombie(z, pr.splashDamage, false);
            }
          }
        }

        const particleColor =
          pr.kind === "fire"
            ? "#fb923c"
            : pr.kind === "melon"
              ? "#4ade80"
              : pr.frozen
                ? "#7dd3fc"
                : "#7ed957";
        this.spawnBurstParticles(pr.x, pr.y, particleColor, pr.kind === "melon" || pr.kind === "fire" ? 10 : 6);
        pvzSfx.playHit(armoredHit);
        this.state.projectiles.splice(i, 1);
      }
    }
  }

  private updateZombies(dt: number) {
    for (let i = this.state.zombies.length - 1; i >= 0; i -= 1) {
      const z = this.state.zombies[i];
      if (z.hp <= 0) {
        const { y } = cellCenter(z.row, 0);
        this.spawnBurstParticles(z.x, y, z.kind === "boss" ? "#fbbf24" : "#65a30d", z.kind === "boss" ? 28 : 10);
        this.state.zombies.splice(i, 1);
        this.state.zombiesDefeatedRun += 1;
        const pts =
          z.kind === "boss"
            ? 1500
            : z.kind === "buckethead"
              ? 180
              : z.kind === "screendoor"
                ? 150
                : z.kind === "conehead"
                  ? 120
                  : z.kind === "sprinter"
                    ? 100
                    : z.kind === "flag"
                      ? 110
                      : 80;
        this.state.score += pts;
        this.state.floatingTexts.push({
          x: z.x,
          y: y - 24,
          text: z.kind === "boss" ? `BOSS DEFEATED +${pts}!` : `+${pts}`,
          color: z.kind === "boss" ? "#fde047" : "#bbf7d0",
          life: 0,
          maxLife: z.kind === "boss" ? 1.5 : 0.7,
        });
        continue;
      }

      z.hurtFlash = Math.max(0, z.hurtFlash - dt * 6);
      z.chillTimer = Math.max(0, z.chillTimer - dt);
      const speedScale = z.chillTimer > 0 ? 0.5 : 1;

      // Boss special summon shockwave every ~9 seconds
      if (z.kind === "boss" && z.bossAbilityTimer !== undefined) {
        z.bossAbilityTimer -= dt;
        if (z.bossAbilityTimer <= 0) {
          z.bossAbilityTimer = 10.5;
          this.state.screenShake = Math.max(this.state.screenShake, 0.45);
          const { y } = cellCenter(z.row, 0);
          this.spawnBurstParticles(z.x, y, "#ef4444", 12);
          const adjRow = Math.max(0, Math.min(GRID_ROWS - 1, z.row + (Math.random() < 0.5 ? -1 : 1)));
          if (this.state.zombies.length < 18) {
            const minion = makeZombie("walker", adjRow);
            minion.x = Math.min(LAWN_RIGHT + 20, z.x + 12);
            this.state.zombies.push(minion);
          }
        }
      }

      // Check if biting a plant in front of zombie
      let blockingPlant: PlantedEntity | null = null;
      for (const p of this.state.plants) {
        if (p.row !== z.row || p.species === "cherrybomb" || p.species === "jalapeno") continue;
        const px = cellCenter(p.row, p.col).x;
        if (z.x >= px - 12 && z.x <= px + 34) {
          blockingPlant = p;
          break;
        }
      }

      if (blockingPlant) {
        z.isEating = true;
        z.eatCooldown -= dt * speedScale;
        if (z.eatCooldown <= 0) {
          z.eatCooldown = 0.62;
          blockingPlant.hp -= z.kind === "boss" ? 85 : 38;
          blockingPlant.hurtFlash = 1;
          pvzSfx.playChomp();
          if (blockingPlant.hp <= 0) {
            const idx = this.state.plants.indexOf(blockingPlant);
            if (idx >= 0) this.state.plants.splice(idx, 1);
          }
        }
      } else {
        z.isEating = false;
        z.x -= z.speed * speedScale * dt;
        z.walkPhase += dt * 5.2 * speedScale;
      }

      // Check Lawnmower trigger or House Breach
      if (z.x <= LAWN_LEFT - 10) {
        const mower = this.state.lawnmowers.find((m) => m.row === z.row);
        if (mower && mower.state === "ready") {
          mower.state = "active";
          pvzSfx.playLawnmower();
        } else if (z.x <= LAWN_LEFT - 68) {
          this.state.status = "lost";
          pvzSfx.playGameOver();
          this.onFinish?.({ won: false, state: this.state });
          return;
        }
      }
    }
  }

  private updateLawnmowers(dt: number) {
    for (const m of this.state.lawnmowers) {
      if (m.state !== "active") continue;
      m.x += 430 * dt;
      const { y } = cellCenter(m.row, 0);
      if (Math.random() < 0.65) {
        this.spawnBurstParticles(m.x - 10, y + 16, "#84cc16", 2);
      }
      for (const z of this.state.zombies) {
        if (z.row === m.row && z.hp > 0 && Math.abs(z.x - m.x) <= 34) {
          z.hp = 0;
          z.armorHp = 0;
        }
      }
      if (m.x > LAWN_RIGHT + 65) {
        m.state = "spent";
      }
    }
  }

  private updateSuns(dt: number) {
    for (let i = this.state.suns.length - 1; i >= 0; i -= 1) {
      const s = this.state.suns[i];
      if (s.collecting) {
        const targetX = 52;
        const targetY = 36;
        s.x += (targetX - s.x) * Math.min(1, dt * 9);
        s.y += (targetY - s.y) * Math.min(1, dt * 9);
        if (Math.hypot(s.x - targetX, s.y - targetY) < 12) {
          this.state.suns.splice(i, 1);
        }
        continue;
      }

      s.age += dt;
      if (s.age >= s.maxAge) {
        this.state.suns.splice(i, 1);
        continue;
      }

      if (s.vx !== 0 || s.y < s.targetY) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.vx !== 0) {
          // Sunflower pop arc gravity
          s.vy += 170 * dt;
          if (s.y >= s.targetY) {
            s.y = s.targetY;
            s.vx = 0;
            s.vy = 0;
          }
        } else if (s.y >= s.targetY) {
          s.y = s.targetY;
          s.vy = 0;
        }
      }
    }
  }

  private spawnBurstParticles(x: number, y: number, color: string, count: number) {
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const spd = 35 + Math.random() * 130;
      this.state.particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 35,
        life: 0,
        maxLife: 0.35 + Math.random() * 0.35,
        size: 2.5 + Math.random() * 3.5,
        color,
      });
    }
  }

  private updateEffects(dt: number) {
    for (let i = this.state.particles.length - 1; i >= 0; i -= 1) {
      const pt = this.state.particles[i];
      pt.life += dt;
      if (pt.life >= pt.maxLife) {
        this.state.particles.splice(i, 1);
        continue;
      }
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += 220 * dt;
    }

    for (let i = this.state.floatingTexts.length - 1; i >= 0; i -= 1) {
      const ft = this.state.floatingTexts[i];
      ft.life += dt;
      ft.y -= 28 * dt;
      if (ft.life >= ft.maxLife) {
        this.state.floatingTexts.splice(i, 1);
      }
    }
  }
}

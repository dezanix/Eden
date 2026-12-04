export const GRID_ROWS = 5;
export const GRID_COLS = 9;

export const CANVAS_WIDTH = 960;
export const CANVAS_HEIGHT = 540;

export const LAWN_LEFT = 165;
export const LAWN_TOP = 84;
export const CELL_W = 82;
export const CELL_H = 84;
export const LAWN_RIGHT = LAWN_LEFT + GRID_COLS * CELL_W;
export const LAWN_BOTTOM = LAWN_TOP + GRID_ROWS * CELL_H;

export type PlantSpeciesId =
  | "sunflower"
  | "twinsunflower"
  | "peashooter"
  | "wallnut"
  | "potatomine"
  | "snowpea"
  | "firepea"
  | "cherrybomb"
  | "jalapeno"
  | "repeater"
  | "melonpult";

export type ZombieKind =
  | "walker"
  | "flag"
  | "sprinter"
  | "conehead"
  | "screendoor"
  | "buckethead"
  | "boss";

export interface PlantCardDef {
  id: PlantSpeciesId;
  name: string;
  cost: number;
  cooldownSec: number;
  maxHp: number;
  unlockLevel: number;
  summary: string;
  accentColor: string;
}

export const PLANT_CARDS: PlantCardDef[] = [
  {
    id: "sunflower",
    name: "Sunflower",
    cost: 50,
    cooldownSec: 2.5,
    maxHp: 320,
    unlockLevel: 1,
    summary: "Produces +100 bonus sun frequently.",
    accentColor: "#f7c948",
  },
  {
    id: "twinsunflower",
    name: "Twin Sunflower",
    cost: 125,
    cooldownSec: 4.0,
    maxHp: 340,
    unlockLevel: 1,
    summary: "Produces twin +100 sun bursts (+200 Sun).",
    accentColor: "#fde047",
  },
  {
    id: "peashooter",
    name: "Peashooter",
    cost: 100,
    cooldownSec: 2.5,
    maxHp: 320,
    unlockLevel: 1,
    summary: "Fires steady peas down its lane.",
    accentColor: "#63c155",
  },
  {
    id: "wallnut",
    name: "Wall-nut",
    cost: 50,
    cooldownSec: 5.5,
    maxHp: 4200,
    unlockLevel: 1,
    summary: "Reinforced shell shields plants behind it.",
    accentColor: "#b8824c",
  },
  {
    id: "potatomine",
    name: "Potato Mine",
    cost: 25,
    cooldownSec: 5.5,
    maxHp: 320,
    unlockLevel: 1,
    summary: "Arms in 4.5s; blasts zombies on contact.",
    accentColor: "#c79a63",
  },
  {
    id: "firepea",
    name: "Fire Pea",
    cost: 150,
    cooldownSec: 3.0,
    maxHp: 340,
    unlockLevel: 2,
    summary: "Launches blazing ember peas with splash burn.",
    accentColor: "#fb923c",
  },
  {
    id: "snowpea",
    name: "Snow Pea",
    cost: 150,
    cooldownSec: 3.0,
    maxHp: 320,
    unlockLevel: 2,
    summary: "Fires frost peas that chill & slow zombies.",
    accentColor: "#6ecbf5",
  },
  {
    id: "jalapeno",
    name: "Jalapeno",
    cost: 125,
    cooldownSec: 9.0,
    maxHp: 9999,
    unlockLevel: 3,
    summary: "Scorches an entire horizontal lane in flames.",
    accentColor: "#ef4444",
  },
  {
    id: "cherrybomb",
    name: "Cherry Bomb",
    cost: 125,
    cooldownSec: 9.5,
    maxHp: 9999,
    unlockLevel: 3,
    summary: "Detonates in a huge 3x3 blast zone.",
    accentColor: "#e64848",
  },
  {
    id: "repeater",
    name: "Repeater",
    cost: 175,
    cooldownSec: 3.0,
    maxHp: 340,
    unlockLevel: 4,
    summary: "Fires double pea volleys each burst.",
    accentColor: "#2b9e4b",
  },
  {
    id: "melonpult",
    name: "Melon-pult",
    cost: 225,
    cooldownSec: 4.5,
    maxHp: 360,
    unlockLevel: 4,
    summary: "Hurls heavy melons with wide splash damage.",
    accentColor: "#16a34a",
  },
];

export interface WaveEntry {
  delaySec: number;
  isHugeWave?: boolean;
  isBossWave?: boolean;
  spawns: { kind: ZombieKind; count: number; row?: number }[];
}

export interface PvzLevelDef {
  id: number;
  name: string;
  subtitle: string;
  atmosphere: "day" | "dusk";
  startingSun: number;
  skySunIntervalSec: number;
  endless?: boolean;
  freePlay?: boolean;
  rewardUnlock?: string;
  waves: WaveEntry[];
}

export const PVZ_LEVELS: PvzLevelDef[] = [
  {
    id: 1,
    name: "Morning Lawn",
    subtitle: "Gentle start — Sunflowers drop +100 Sun to build your defense quickly.",
    atmosphere: "day",
    startingSun: 250,
    skySunIntervalSec: 4.5,
    rewardUnlock: "Fire Pea & Snow Pea",
    waves: [
      { delaySec: 9, spawns: [{ kind: "walker", count: 1 }] },
      { delaySec: 12, spawns: [{ kind: "walker", count: 2 }] },
      { delaySec: 12, spawns: [{ kind: "sprinter", count: 1 }, { kind: "walker", count: 1 }] },
      {
        delaySec: 13,
        isHugeWave: true,
        spawns: [
          { kind: "flag", count: 1 },
          { kind: "walker", count: 3 },
        ],
      },
    ],
  },
  {
    id: 2,
    name: "Sunlit Backyard",
    subtitle: "Coneheads & Sprinters join! Try Fire Pea splash and Snow Pea frost.",
    atmosphere: "day",
    startingSun: 250,
    skySunIntervalSec: 4.5,
    rewardUnlock: "Jalapeno & Cherry Bomb",
    waves: [
      { delaySec: 8, spawns: [{ kind: "walker", count: 2 }] },
      { delaySec: 11, spawns: [{ kind: "sprinter", count: 1 }, { kind: "walker", count: 1 }] },
      { delaySec: 12, spawns: [{ kind: "conehead", count: 1 }, { kind: "walker", count: 2 }] },
      { delaySec: 12, spawns: [{ kind: "conehead", count: 2 }, { kind: "walker", count: 1 }] },
      {
        delaySec: 13,
        isHugeWave: true,
        spawns: [
          { kind: "flag", count: 1 },
          { kind: "conehead", count: 2 },
          { kind: "walker", count: 4 },
        ],
      },
    ],
  },
  {
    id: 3,
    name: "Dewdrop Defense",
    subtitle: "Screen-Door shields arrive! Clear lanes cleanly with Jalapeno & Cherry Bomb.",
    atmosphere: "day",
    startingSun: 275,
    skySunIntervalSec: 4.5,
    rewardUnlock: "Repeater & Melon-pult",
    waves: [
      { delaySec: 8, spawns: [{ kind: "walker", count: 2 }] },
      { delaySec: 10, spawns: [{ kind: "conehead", count: 1 }, { kind: "sprinter", count: 1 }] },
      { delaySec: 11, spawns: [{ kind: "screendoor", count: 1 }, { kind: "walker", count: 2 }] },
      {
        delaySec: 12,
        isHugeWave: true,
        spawns: [
          { kind: "flag", count: 1 },
          { kind: "conehead", count: 2 },
          { kind: "walker", count: 4 },
        ],
      },
      { delaySec: 13, spawns: [{ kind: "screendoor", count: 2 }, { kind: "walker", count: 2 }] },
      {
        delaySec: 13,
        isHugeWave: true,
        spawns: [
          { kind: "flag", count: 1 },
          { kind: "conehead", count: 3 },
          { kind: "walker", count: 4 },
        ],
      },
    ],
  },
  {
    id: 4,
    name: "Twilight Porch",
    subtitle: "Buckethead knights march under dusk skies. Unleash heavy Melon-pults.",
    atmosphere: "dusk",
    startingSun: 300,
    skySunIntervalSec: 4.5,
    rewardUnlock: "Boss Showdown",
    waves: [
      { delaySec: 7, spawns: [{ kind: "walker", count: 2 }] },
      { delaySec: 10, spawns: [{ kind: "conehead", count: 2 }, { kind: "sprinter", count: 1 }] },
      { delaySec: 11, spawns: [{ kind: "buckethead", count: 1 }, { kind: "screendoor", count: 1 }] },
      {
        delaySec: 12,
        isHugeWave: true,
        spawns: [
          { kind: "flag", count: 1 },
          { kind: "buckethead", count: 1 },
          { kind: "conehead", count: 2 },
          { kind: "walker", count: 3 },
        ],
      },
      { delaySec: 13, spawns: [{ kind: "buckethead", count: 2 }, { kind: "conehead", count: 2 }] },
      {
        delaySec: 14,
        isHugeWave: true,
        spawns: [
          { kind: "flag", count: 1 },
          { kind: "buckethead", count: 2 },
          { kind: "screendoor", count: 2 },
          { kind: "walker", count: 4 },
        ],
      },
    ],
  },
  {
    id: 5,
    name: "Botanical Boss Stand",
    subtitle: "Defeat the Dr. Zombotany Overlord Boss & his legion to claim total victory!",
    atmosphere: "dusk",
    startingSun: 325,
    skySunIntervalSec: 4.2,
    rewardUnlock: "Grand Lawn Champion",
    waves: [
      { delaySec: 7, spawns: [{ kind: "walker", count: 2 }, { kind: "conehead", count: 1 }] },
      { delaySec: 10, spawns: [{ kind: "screendoor", count: 1 }, { kind: "sprinter", count: 2 }] },
      { delaySec: 11, spawns: [{ kind: "buckethead", count: 1 }, { kind: "conehead", count: 2 }] },
      {
        delaySec: 12,
        isHugeWave: true,
        spawns: [
          { kind: "flag", count: 1 },
          { kind: "buckethead", count: 2 },
          { kind: "conehead", count: 2 },
          { kind: "walker", count: 4 },
        ],
      },
      { delaySec: 13, spawns: [{ kind: "buckethead", count: 2 }, { kind: "screendoor", count: 2 }] },
      {
        delaySec: 14,
        isHugeWave: true,
        isBossWave: true,
        spawns: [
          { kind: "flag", count: 1 },
          { kind: "boss", count: 1, row: 2 },
          { kind: "conehead", count: 3 },
          { kind: "walker", count: 4 },
        ],
      },
    ],
  },
  {
    id: 6,
    name: "Endless Lawn Survival",
    subtitle: "Free open sandbox — infinite escalating waves with all 11 plants & Boss battles!",
    atmosphere: "day",
    startingSun: 350,
    skySunIntervalSec: 4.0,
    endless: true,
    freePlay: true,
    waves: [
      { delaySec: 7, spawns: [{ kind: "walker", count: 2 }] },
      { delaySec: 10, spawns: [{ kind: "conehead", count: 2 }, { kind: "sprinter", count: 1 }] },
      { delaySec: 11, spawns: [{ kind: "buckethead", count: 1 }, { kind: "screendoor", count: 1 }] },
    ],
  },
];

export interface PlantedEntity {
  id: string;
  species: PlantSpeciesId;
  row: number;
  col: number;
  hp: number;
  maxHp: number;
  actionTimer: number;
  armed: boolean; // For Potato Mine
  fuseTimer: number; // For Cherry Bomb / Jalapeno
  recoil: number; // Visual fire kickback 0..1
  hurtFlash: number; // 0..1
  birthAnim: number; // 0..1
}

export interface ZombieEntity {
  id: string;
  kind: ZombieKind;
  row: number;
  x: number;
  hp: number;
  maxHp: number;
  armorHp: number;
  maxArmorHp: number;
  speed: number;
  chillTimer: number;
  eatCooldown: number;
  isEating: boolean;
  hurtFlash: number;
  walkPhase: number;
  bossAbilityTimer?: number;
}

export type ProjectileKind = "pea" | "frozen" | "fire" | "melon";

export interface ProjectileEntity {
  id: string;
  kind: ProjectileKind;
  row: number;
  x: number;
  y: number;
  vx: number;
  damage: number;
  frozen: boolean;
  splashRadiusPx?: number;
  splashDamage?: number;
}

export interface SunOrbEntity {
  id: string;
  x: number;
  y: number;
  startY: number;
  targetY: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
  value: number;
  collecting: boolean;
}

export interface LawnmowerEntity {
  row: number;
  x: number;
  state: "ready" | "active" | "spent";
}

export interface ParticleEntity {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

export interface FloatingTextEntity {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface PvzGameState {
  levelId: number;
  status: "playing" | "paused" | "won" | "lost";
  sun: number;
  score: number;
  speedMultiplier: 1 | 2;
  elapsedSec: number;
  waveIndex: number;
  totalWaves: number;
  waveTimerSec: number;
  pendingSpawns: { delay: number; kind: ZombieKind; row: number }[];
  hugeWaveBannerTimer: number;
  bossBannerTimer: number;
  skySunTimer: number;
  selectedCard: PlantSpeciesId | "shovel" | null;
  cooldowns: Record<PlantSpeciesId, number>;
  plants: PlantedEntity[];
  zombies: ZombieEntity[];
  projectiles: ProjectileEntity[];
  suns: SunOrbEntity[];
  lawnmowers: LawnmowerEntity[];
  particles: ParticleEntity[];
  floatingTexts: FloatingTextEntity[];
  screenShake: number;
  zombiesDefeatedRun: number;
  sunCollectedRun: number;
  plantsPlacedRun: number;
}

export interface PvzSaveData {
  currentLevel: number;
  highestUnlockedLevel: number;
  levelsCompleted: number[];
  highScore: number;
  totalZombiesDefeated: number;
  totalSunCollected: number;
  totalGamesPlayed: number;
  totalPlantsPlaced: number;
  achievements: string[];
  soundMuted: boolean;
  updatedAt: number;
}

export interface PvzAchievementDef {
  id: string;
  title: string;
  description: string;
  check: (
    save: PvzSaveData,
    run?: { zombiesDefeatedRun: number; plantsPlacedRun: number; won: boolean; levelId: number },
  ) => boolean;
}

export const PVZ_ACHIEVEMENTS: PvzAchievementDef[] = [
  {
    id: "first-sprout",
    title: "First Sprout Defense",
    description: "Plant your first botanical defender on the lawn.",
    check: (save) => save.totalPlantsPlaced >= 1,
  },
  {
    id: "morning-victory",
    title: "Morning Lawn Cleared",
    description: "Complete Stage 1 without letting zombies inside.",
    check: (save) => save.levelsCompleted.includes(1),
  },
  {
    id: "solar-harvest",
    title: "Solar Botanist",
    description: "Collect 1,500 lifetime Sun energy.",
    check: (save) => save.totalSunCollected >= 1500,
  },
  {
    id: "zombie-sweeper",
    title: "Lawn Guardian",
    description: "Defeat 100 zombies across all matches.",
    check: (save) => save.totalZombiesDefeated >= 100,
  },
  {
    id: "frost-tactician",
    title: "Elemental Tactician",
    description: "Clear Stage 3 and master Jalapeno & Cherry Bomb.",
    check: (save) => save.levelsCompleted.includes(3),
  },
  {
    id: "twilight-survivor",
    title: "Twilight Conqueror",
    description: "Overcome the Buckethead knights in Stage 4.",
    check: (save) => save.levelsCompleted.includes(4),
  },
  {
    id: "botanical-champion",
    title: "Eden Boss Slayer",
    description: "Defeat Dr. Zombotany Overlord & clear all 5 Adventure stages.",
    check: (save) => save.levelsCompleted.includes(5),
  },
  {
    id: "high-scorer",
    title: "Golden Defense",
    description: "Reach a high score of 3,000 points or more.",
    check: (save) => save.highScore >= 3000,
  },
];

export function createDefaultPvzSave(): PvzSaveData {
  return {
    currentLevel: 1,
    highestUnlockedLevel: 1,
    levelsCompleted: [],
    highScore: 0,
    totalZombiesDefeated: 0,
    totalSunCollected: 0,
    totalGamesPlayed: 0,
    totalPlantsPlaced: 0,
    achievements: [],
    soundMuted: false,
    updatedAt: Date.now(),
  };
}

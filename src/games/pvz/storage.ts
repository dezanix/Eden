import { PVZ_ACHIEVEMENTS, createDefaultPvzSave, type PvzSaveData } from "./types";

const DB_NAME = "eden-pvz-db";
const DB_VERSION = 1;
const STORE_NAME = "gameSaves";
const SAVE_KEY = "plants-vs-zombies";
const FALLBACK_STORAGE_KEY = "eden-pvz-save-fallback";

let memoryFallback: PvzSaveData | null = null;

function sanitizeSave(raw: Partial<PvzSaveData> | null | undefined): PvzSaveData {
  const base = createDefaultPvzSave();
  if (!raw || typeof raw !== "object") return base;

  const highest = Math.max(1, Math.min(6, Math.round(Number(raw.highestUnlockedLevel ?? 1) || 1)));
  const current = Math.max(1, Math.min(highest, Math.round(Number(raw.currentLevel ?? 1) || 1)));
  const levelsCompleted = Array.isArray(raw.levelsCompleted)
    ? Array.from(
        new Set(
          raw.levelsCompleted
            .map((n) => Math.round(Number(n)))
            .filter((n) => Number.isFinite(n) && n >= 1 && n <= 6),
        ),
      ).sort((a, b) => a - b)
    : [];
  const achievements = Array.isArray(raw.achievements)
    ? Array.from(new Set(raw.achievements.filter((a): a is string => typeof a === "string" && a.length > 0 && a.length <= 64))).slice(0, 30)
    : [];

  return {
    currentLevel: current,
    highestUnlockedLevel: highest,
    levelsCompleted,
    highScore: Math.max(0, Math.min(10_000_000, Math.round(Number(raw.highScore ?? 0) || 0))),
    totalZombiesDefeated: Math.max(0, Math.min(1_000_000, Math.round(Number(raw.totalZombiesDefeated ?? 0) || 0))),
    totalSunCollected: Math.max(0, Math.min(10_000_000, Math.round(Number(raw.totalSunCollected ?? 0) || 0))),
    totalGamesPlayed: Math.max(0, Math.min(100_000, Math.round(Number(raw.totalGamesPlayed ?? 0) || 0))),
    totalPlantsPlaced: Math.max(0, Math.min(1_000_000, Math.round(Number(raw.totalPlantsPlaced ?? 0) || 0))),
    achievements,
    soundMuted: Boolean(raw.soundMuted),
    updatedAt: Number(raw.updatedAt) || Date.now(),
  };
}

function openDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === "undefined") return Promise.resolve(null);
  return new Promise((resolve) => {
    let settled = false;
    const finish = (db: IDBDatabase | null) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve(db);
    };
    const timer = window.setTimeout(() => finish(null), 800);
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => finish(req.result);
      req.onerror = () => finish(null);
      req.onblocked = () => finish(null);
    } catch {
      finish(null);
    }
  });
}

export async function loadLocalPvzSave(): Promise<PvzSaveData> {
  const db = await openDb();
  if (db) {
    try {
      const record = await new Promise<PvzSaveData | null>((resolve) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(SAVE_KEY);
        req.onsuccess = () => resolve((req.result as PvzSaveData | undefined) ?? null);
        req.onerror = () => resolve(null);
      });
      db.close();
      if (record) return sanitizeSave(record);
    } catch {
      db.close();
    }
  }

  try {
    if (typeof localStorage !== "undefined") {
      const raw = localStorage.getItem(FALLBACK_STORAGE_KEY);
      if (raw) return sanitizeSave(JSON.parse(raw) as Partial<PvzSaveData>);
    }
  } catch {
    // ignore fallback read error
  }

  return memoryFallback ? sanitizeSave(memoryFallback) : createDefaultPvzSave();
}

export async function saveLocalPvzSave(save: PvzSaveData): Promise<PvzSaveData> {
  const clean = sanitizeSave({ ...save, updatedAt: save.updatedAt || Date.now() });
  memoryFallback = clean;

  const db = await openDb();
  if (db) {
    try {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        const store = tx.objectStore(STORE_NAME);
        const req = store.put(clean, SAVE_KEY);
        req.onsuccess = () => resolve();
        req.onerror = () => resolve();
      });
      db.close();
    } catch {
      db.close();
    }
  }

  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(FALLBACK_STORAGE_KEY, JSON.stringify(clean));
    }
  } catch {
    // ignore storage quota errors
  }

  return clean;
}

export function evaluatePvzAchievements(save: PvzSaveData): PvzSaveData {
  const unlocked = new Set(save.achievements);
  for (const ach of PVZ_ACHIEVEMENTS) {
    if (!unlocked.has(ach.id) && ach.check(save)) {
      unlocked.add(ach.id);
    }
  }
  return {
    ...save,
    achievements: Array.from(unlocked),
  };
}

export function applyRunOutcomeToSave(
  prev: PvzSaveData,
  run: {
    levelId: number;
    won: boolean;
    score: number;
    zombiesDefeatedRun: number;
    sunCollectedRun: number;
    plantsPlacedRun: number;
  },
): PvzSaveData {
  const nextCompleted = new Set(prev.levelsCompleted);
  let nextHighest = prev.highestUnlockedLevel;
  let nextCurrent = run.levelId;

  if (run.won) {
    nextCompleted.add(run.levelId);
    if (run.levelId < 6 && run.levelId + 1 > nextHighest) {
      nextHighest = run.levelId + 1;
      nextCurrent = nextHighest;
    }
  }

  const merged: PvzSaveData = {
    ...prev,
    currentLevel: Math.min(nextCurrent, nextHighest),
    highestUnlockedLevel: nextHighest,
    levelsCompleted: Array.from(nextCompleted).sort((a, b) => a - b),
    highScore: Math.max(prev.highScore, Math.round(run.score)),
    totalZombiesDefeated: prev.totalZombiesDefeated + Math.max(0, run.zombiesDefeatedRun),
    totalSunCollected: prev.totalSunCollected + Math.max(0, run.sunCollectedRun),
    totalGamesPlayed: prev.totalGamesPlayed + 1,
    totalPlantsPlaced: prev.totalPlantsPlaced + Math.max(0, run.plantsPlacedRun),
    updatedAt: Date.now(),
  };

  return evaluatePvzAchievements(merged);
}

export function hasMeaningfulPvzProgress(save: PvzSaveData): boolean {
  return (
    save.totalGamesPlayed > 0 ||
    save.highScore > 0 ||
    save.levelsCompleted.length > 0 ||
    save.totalZombiesDefeated > 0 ||
    save.totalPlantsPlaced > 0
  );
}

export function arePvzSavesDifferent(a: PvzSaveData, b: PvzSaveData): boolean {
  return (
    a.highestUnlockedLevel !== b.highestUnlockedLevel ||
    a.highScore !== b.highScore ||
    a.totalZombiesDefeated !== b.totalZombiesDefeated ||
    a.totalSunCollected !== b.totalSunCollected ||
    a.totalGamesPlayed !== b.totalGamesPlayed ||
    a.levelsCompleted.join(",") !== b.levelsCompleted.join(",") ||
    a.achievements.join(",") !== b.achievements.join(",")
  );
}

export function mergePvzSaves(local: PvzSaveData, cloud: PvzSaveData): PvzSaveData {
  const mergedLevels = Array.from(new Set([...local.levelsCompleted, ...cloud.levelsCompleted])).sort(
    (a, b) => a - b,
  );
  const highestUnlockedLevel = Math.max(local.highestUnlockedLevel, cloud.highestUnlockedLevel);
  const merged: PvzSaveData = {
    currentLevel: Math.min(highestUnlockedLevel, Math.max(local.currentLevel, cloud.currentLevel)),
    highestUnlockedLevel,
    levelsCompleted: mergedLevels,
    highScore: Math.max(local.highScore, cloud.highScore),
    totalZombiesDefeated: Math.max(local.totalZombiesDefeated, cloud.totalZombiesDefeated),
    totalSunCollected: Math.max(local.totalSunCollected, cloud.totalSunCollected),
    totalGamesPlayed: Math.max(local.totalGamesPlayed, cloud.totalGamesPlayed),
    totalPlantsPlaced: Math.max(local.totalPlantsPlaced, cloud.totalPlantsPlaced),
    achievements: Array.from(new Set([...local.achievements, ...cloud.achievements])).slice(0, 30),
    soundMuted: local.updatedAt >= cloud.updatedAt ? local.soundMuted : cloud.soundMuted,
    updatedAt: Date.now(),
  };
  return evaluatePvzAchievements(merged);
}

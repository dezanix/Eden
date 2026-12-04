import { doc, getDoc, serverTimestamp, setDoc, updateDoc, type Timestamp } from "firebase/firestore";
import { OperationType, db, handleFirestoreError } from "../../lib/firebase";
import { createDefaultPvzSave, type PvzSaveData } from "./types";

const GAME_ID = "plants-vs-zombies";

function tsToMs(value: unknown): number {
  if (value && typeof value === "object" && "toMillis" in value) {
    return (value as Timestamp).toMillis();
  }
  return Date.now();
}

export async function fetchCloudPvzSave(uid: string): Promise<PvzSaveData | null> {
  const ref = doc(db, "users", uid, "gameSaves", GAME_ID);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const d = snap.data();
    const base = createDefaultPvzSave();
    return {
      currentLevel: Number(d.currentLevel ?? base.currentLevel),
      highestUnlockedLevel: Number(d.highestUnlockedLevel ?? base.highestUnlockedLevel),
      levelsCompleted: Array.isArray(d.levelsCompleted) ? d.levelsCompleted.map(Number) : [],
      highScore: Number(d.highScore ?? 0),
      totalZombiesDefeated: Number(d.totalZombiesDefeated ?? 0),
      totalSunCollected: Number(d.totalSunCollected ?? 0),
      totalGamesPlayed: Number(d.totalGamesPlayed ?? 0),
      totalPlantsPlaced: Number(d.totalPlantsPlaced ?? 0),
      achievements: Array.isArray(d.achievements) ? d.achievements.map(String) : [],
      soundMuted: Boolean(d.soundMuted),
      updatedAt: tsToMs(d.updatedAt),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `users/${uid}/gameSaves/${GAME_ID}`);
  }
}

export async function writeCloudPvzSave(uid: string, save: PvzSaveData): Promise<void> {
  const ref = doc(db, "users", uid, "gameSaves", GAME_ID);
  const path = `users/${uid}/gameSaves/${GAME_ID}`;

  const highest = Math.max(1, Math.min(6, Math.round(save.highestUnlockedLevel)));
  const current = Math.max(1, Math.min(highest, Math.round(save.currentLevel)));
  const mutableFields = {
    currentLevel: current,
    highestUnlockedLevel: highest,
    levelsCompleted: save.levelsCompleted.filter((n) => n >= 1 && n <= 6).slice(0, 20),
    highScore: Math.max(0, Math.min(10_000_000, Math.round(save.highScore))),
    totalZombiesDefeated: Math.max(0, Math.min(1_000_000, Math.round(save.totalZombiesDefeated))),
    totalSunCollected: Math.max(0, Math.min(10_000_000, Math.round(save.totalSunCollected))),
    totalGamesPlayed: Math.max(0, Math.min(100_000, Math.round(save.totalGamesPlayed))),
    totalPlantsPlaced: Math.max(0, Math.min(1_000_000, Math.round(save.totalPlantsPlaced))),
    achievements: save.achievements.slice(0, 30),
    soundMuted: Boolean(save.soundMuted),
    updatedAt: serverTimestamp(),
  };

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        id: GAME_ID,
        userId: uid,
        gameId: GAME_ID,
        ...mutableFields,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, mutableFields);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

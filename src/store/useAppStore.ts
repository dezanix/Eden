import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  EnvConfig,
  JournalEntry,
  PlacedObject,
  PlantState,
  SoundSettings,
  ToolType,
  UserProfile,
} from "../types";

export const ENVIRONMENTS: EnvConfig[] = [
  { id: "forest", name: "Enchanted Forest", skyTop: "#0b241a", skyBottom: "#123a28", ground: "#1d4a33", sun: "#f4e3b2", accent: "#57a376", fog: "rgba(183,199,178,0.10)" },
  { id: "meadow", name: "Spring Meadow", skyTop: "#f6ecd2", skyBottom: "#dce8c3", ground: "#7fae5e", sun: "#fff3cf", accent: "#176b4d", fog: "rgba(255,255,255,0.35)" },
  { id: "moonlit", name: "Moonlit Garden", skyTop: "#050d1a", skyBottom: "#0e2138", ground: "#12293f", sun: "#cfe0ff", accent: "#7d9478", fog: "rgba(160,180,220,0.12)" },
  { id: "japanese", name: "Japanese Garden", skyTop: "#f3ead8", skyBottom: "#d8cdb4", ground: "#8a9a6b", sun: "#fff0c8", accent: "#3e8b65", fog: "rgba(255,250,235,0.5)" },
  { id: "tropical", name: "Tropical Paradise", skyTop: "#0d3b2e", skyBottom: "#1f7a52", ground: "#2f8f5b", sun: "#ffe9a8", accent: "#a7bba3", fog: "rgba(140,220,180,0.12)" },
  { id: "autumn", name: "Autumn Garden", skyTop: "#241306", skyBottom: "#6e3a14", ground: "#4a2c12", sun: "#f7d9a0", accent: "#c07a3e", fog: "rgba(230,200,160,0.10)" },
];

interface AppState {
  theme: "dark" | "light";
  setTheme: (theme: "dark" | "light") => void;
  sound: SoundSettings;
  setSound: (sound: SoundSettings) => void;
  user: UserProfile;
  setGardenName: (gardenName: string) => void;
  env: EnvConfig;
  setEnv: (env: EnvConfig) => void;
  tool: ToolType;
  setTool: (tool: ToolType) => void;
  objects: PlacedObject[];
  placeObject: (input: Omit<PlacedObject, "id">) => void;
  updateObject: (id: string, patch: Partial<PlacedObject>) => void;
  removeObjects: (ids: string[]) => void;
  past: PlacedObject[][];
  future: PlacedObject[][];
  undo: () => void;
  redo: () => void;
  plants: Record<string, PlantState>;
  plantedIds: string[];
  plantSeed: (speciesId: string, durationMs: number) => void;
  waterPlant: (speciesId: string) => void;
  collectBloom: (speciesId: string) => void;
  stats: { planted: number; watered: number; bloomed: number; placed: number };
  favorites: string[];
  toggleFavorite: (id: string) => void;
  entries: JournalEntry[];
  addEntry: (entry: Omit<JournalEntry, "id">) => void;
  unlocked: string[];
  unlock: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: "dark",
      setTheme: (theme) => set({ theme }),
      sound: { enabled: false, volume: 0.6, ambience: "forest" },
      setSound: (sound) => set({ sound }),
      user: { name: "Ava", gardenName: "Whispering Pines", joinedAt: Date.now() },
      setGardenName: (gardenName) => set({ user: { ...get().user, gardenName } }),
      env: ENVIRONMENTS[0],
      setEnv: (env) => set({ env }),
      tool: "select",
      setTool: (tool) => set({ tool }),
      objects: [],
      placeObject: (input) =>
        set((s) => ({
          objects: [
            ...s.objects,
            { ...input, id: crypto.randomUUID() },
          ],
          past: s.objects.map((o) => ({ ...o })),
          future: [],
          stats: { ...s.stats, placed: s.stats.placed + 1 },
        })),
      updateObject: (id, patch) =>
        set((s) => ({
          objects: s.objects.map((o) => (o.id === id ? { ...o, ...patch } : o)),
          past: s.objects.map((o) => ({ ...o })),
          future: [],
        })),
      removeObjects: (ids) =>
        set((s) => {
          const removed = new Set(ids);
          const next = s.objects.filter((o) => !removed.has(o.id));
          return {
            objects: next,
            past: s.objects.map((o) => ({ ...o })),
            future: [],
          };
        }),
      past: [],
      future: [],
      undo: () =>
        set((s) => {
          const previous = s.past[s.past.length - 1];
          if (!previous) return {};
          const objects = previous.map((o) => ({ ...o }));
          return {
            objects,
            past: s.past.slice(0, -1),
            future: [s.objects.map((o) => ({ ...o }))],
          };
        }),
      redo: () =>
        set((s) => {
          const next = s.future[s.future.length - 1];
          if (!next) return {};
          const objects = next.map((o) => ({ ...o }));
          return {
            objects,
            past: [...s.past.map((o) => ({ ...o })), s.objects.map((o) => ({ ...o }))],
            future: s.future.slice(0, -1),
          };
        }),
      plants: {},
      plantedIds: [],
      plantSeed: (speciesId, durationMs) =>
        set((s) => ({
          plants:
            speciesId in s.plants
              ? s.plants
              : { ...s.plants, [speciesId]: { id: speciesId, progress: 0, hydrated: false, bloomed: false, plantedAt: Date.now(), updatedAt: Date.now(), durationMs } },
          plantedIds: s.plantedIds.includes(speciesId) ? s.plantedIds : [...s.plantedIds, speciesId],
          stats: { ...s.stats, planted: s.stats.planted + 1 },
        })),
      waterPlant: (speciesId) =>
        set((s) => {
          const plant = s.plants[speciesId];
          if (!plant) return {};
          return {
            plants: {
              ...s.plants,
              [speciesId]: { ...plant, hydrated: true, updatedAt: Date.now(), progress: Math.min(1, plant.progress + 0.15) },
            },
            stats: { ...s.stats, watered: s.stats.watered + 1 },
          };
        }),
      collectBloom: (speciesId) =>
        set((s) => {
          const plant = s.plants[speciesId];
          if (!plant) return {};
          return {
            plants: { ...s.plants, [speciesId]: { ...plant, bloomed: true, progress: 1, updatedAt: Date.now() } },
            stats: { ...s.stats, bloomed: s.stats.bloomed + 1 },
          };
        }),
      stats: { planted: 0, watered: 0, bloomed: 0, placed: 0 },
      favorites: [],
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [...s.favorites, id],
        })),
      entries: [],
      addEntry: (entry) =>
        set((s) => ({
          entries: [{ ...entry, id: crypto.randomUUID() }, ...s.entries].slice(0, 50),
        })),
      unlocked: [],
      unlock: (id) => set((s) => (s.unlocked.includes(id) ? s : { unlocked: [...s.unlocked, id] })),
    }),
    {
      name: "eden-state",
      partialize: (s) => ({
        theme: s.theme,
        sound: s.sound,
        user: s.user,
        env: s.env,
        objects: s.objects,
        plants: s.plants,
        plantedIds: s.plantedIds,
        stats: s.stats,
        favorites: s.favorites,
        entries: s.entries,
        unlocked: s.unlocked,
      }),
    },
  ),
);

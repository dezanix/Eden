import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AsmrTrackId, AudioSettings, GlobalWeatherMode, ToastMessage } from "../types";

interface AppState {
  theme: "dark" | "light";
  setTheme: (theme: "dark" | "light") => void;

  weatherMode: GlobalWeatherMode;
  setWeatherMode: (mode: GlobalWeatherMode) => void;
  dimWeatherInGame: boolean;
  setDimWeatherInGame: (dim: boolean) => void;

  audio: AudioSettings;
  setAudio: (patch: Partial<AudioSettings>) => void;
  toggleAudioEnabled: () => void;
  setAsmrTrack: (track: AsmrTrackId) => void;

  favorites: string[];
  setFavorites: (favorites: string[]) => void;
  toggleFavorite: (id: string) => void;

  toast: ToastMessage | null;
  showToast: (message: string, tone?: ToastMessage["tone"]) => void;
  clearToast: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: "dark",
      setTheme: (theme) => set({ theme }),

      weatherMode: "clear",
      setWeatherMode: (weatherMode) => set({ weatherMode }),
      dimWeatherInGame: true,
      setDimWeatherInGame: (dimWeatherInGame) => set({ dimWeatherInGame }),

      audio: {
        enabled: false,
        masterVolume: 0.85,
        ambientVolume: 0.65,
        track: "auto",
      },
      setAudio: (patch) =>
        set((s) => ({
          audio: {
            ...s.audio,
            ...patch,
            masterVolume: Math.max(0, Math.min(1, patch.masterVolume ?? s.audio.masterVolume)),
            ambientVolume: Math.max(0, Math.min(1, patch.ambientVolume ?? s.audio.ambientVolume)),
          },
        })),
      toggleAudioEnabled: () =>
        set((s) => ({
          audio: { ...s.audio, enabled: !s.audio.enabled },
        })),
      setAsmrTrack: (track) =>
        set((s) => ({
          audio: { ...s.audio, track },
        })),

      favorites: [],
      setFavorites: (favorites) => set({ favorites }),
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id)
            ? s.favorites.filter((f) => f !== id)
            : [...s.favorites, id],
        })),

      toast: null,
      showToast: (message, tone = "info") => set({ toast: { id: Date.now(), message, tone } }),
      clearToast: () => set({ toast: null }),
    }),
    {
      name: "eden-preferences",
      partialize: (s) => ({
        theme: s.theme,
        weatherMode: s.weatherMode,
        dimWeatherInGame: s.dimWeatherInGame,
        audio: s.audio,
        favorites: s.favorites,
      }),
    },
  ),
);

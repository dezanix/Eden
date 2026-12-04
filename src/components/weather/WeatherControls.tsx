import { useEffect, useRef, useState } from "react";
import {
  CloudFog,
  CloudRain,
  CloudSnow,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";
import { ASMR_TRACK_LABELS, resolveEffectiveTrack } from "../../hooks/useAmbientSound";
import { useAppStore } from "../../store/useAppStore";
import type { AsmrTrackId, GlobalWeatherMode } from "../../types";

const WEATHER_OPTIONS: { id: GlobalWeatherMode; label: string; icon: typeof Sun }[] = [
  { id: "clear", label: "Clear", icon: Sparkles },
  { id: "rain", label: "Rain", icon: CloudRain },
  { id: "sunshine", label: "Sunshine", icon: Sun },
  { id: "mist", label: "Mist", icon: CloudFog },
  { id: "snow", label: "Snow", icon: CloudSnow },
];

export default function WeatherControls() {
  const weatherMode = useAppStore((s) => s.weatherMode);
  const setWeatherMode = useAppStore((s) => s.setWeatherMode);
  const dimWeatherInGame = useAppStore((s) => s.dimWeatherInGame);
  const setDimWeatherInGame = useAppStore((s) => s.setDimWeatherInGame);
  const audio = useAppStore((s) => s.audio);
  const setAudio = useAppStore((s) => s.setAudio);
  const toggleAudioEnabled = useAppStore((s) => s.toggleAudioEnabled);
  const setAsmrTrack = useAppStore((s) => s.setAsmrTrack);

  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const activeWeatherDef =
    WEATHER_OPTIONS.find((w) => w.id === weatherMode) ?? WEATHER_OPTIONS[0];
  const ActiveIcon = activeWeatherDef.icon;
  const resolvedTrack = resolveEffectiveTrack(audio.track, weatherMode);

  return (
    <div ref={wrapRef} className="relative flex items-center gap-2">
      <button
        type="button"
        onClick={toggleAudioEnabled}
        aria-label={audio.enabled ? "Mute ambient ASMR sound" : "Enable ambient ASMR sound"}
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
          audio.enabled
            ? "border-emerald-400/45 bg-emerald-800/80 text-white hover:bg-emerald-700"
            : "border-white/15 bg-white/5 text-forest-100/80 hover:bg-white/10"
        }`}
      >
        {audio.enabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      </button>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Atmosphere & ASMR Sound Controls"
        className={`inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-2.5 sm:px-3.5 text-xs font-medium tracking-wide transition ${
          open || weatherMode !== "clear"
            ? "border-emerald-300/50 bg-emerald-800/70 text-white"
            : "border-white/15 bg-white/5 text-forest-100/85 hover:bg-white/10"
        }`}
      >
        <ActiveIcon className="h-3.5 w-3.5 shrink-0 text-emerald-200" />
        <span className="hidden sm:inline">{activeWeatherDef.label}</span>
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label="Atmosphere and ASMR Audio Controls"
          className="glass-dark absolute right-0 top-12 z-50 mt-1 w-[min(20rem,calc(100vw-2rem))] rounded-3xl p-4 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div>
              <p className="eyebrow text-[10px] text-emerald-200/80">Atmosphere</p>
              <p className="mt-0.5 text-xs text-forest-100/75">
                Active: <span className="font-medium text-forest-50">{activeWeatherDef.label}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={toggleAudioEnabled}
              className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                audio.enabled
                  ? "bg-emerald-600 text-white hover:bg-emerald-500"
                  : "border border-white/15 bg-white/5 text-forest-100/75 hover:bg-white/10"
              }`}
            >
              {audio.enabled ? "Sound On" : "Muted"}
            </button>
          </div>

          {/* Weather Modes */}
          <div className="mt-3">
            <p className="mb-2 text-[10px] font-medium tracking-[0.18em] uppercase text-forest-200/60">
              Weather Mode
            </p>
            <div className="grid grid-cols-2 gap-2">
              {WEATHER_OPTIONS.map((w) => {
                const Icon = w.icon;
                const active = weatherMode === w.id;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWeatherMode(w.id)}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                      active
                        ? "border-emerald-300/60 bg-emerald-500/25 text-white"
                        : "border-white/10 bg-black/25 text-forest-100/75 hover:border-white/25 hover:text-forest-50"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-emerald-200" />
                    <span>{w.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ASMR Track Selector */}
          <div className="mt-3.5">
            <div className="mb-1 flex items-center justify-between">
              <label
                htmlFor="eden-asmr-select"
                className="text-[10px] font-medium tracking-[0.18em] uppercase text-forest-200/60"
              >
                ASMR Soundscape
              </label>
              {audio.track === "auto" ? (
                <span className="text-[10px] text-emerald-200/80">
                  → {ASMR_TRACK_LABELS[resolvedTrack]}
                </span>
              ) : null}
            </div>
            <select
              id="eden-asmr-select"
              value={audio.track}
              onChange={(e) => {
                setAsmrTrack(e.target.value as AsmrTrackId);
                if (!audio.enabled) setAudio({ enabled: true });
              }}
              className="w-full rounded-xl border border-white/15 bg-black/35 px-3 py-2 text-xs text-forest-50 focus:border-emerald-300/50 focus:outline-none"
            >
              {(Object.keys(ASMR_TRACK_LABELS) as AsmrTrackId[]).map((id) => (
                <option key={id} value={id} className="bg-forest-900 text-forest-50">
                  {ASMR_TRACK_LABELS[id]}
                </option>
              ))}
            </select>
          </div>

          {/* Sliders */}
          <div className="mt-3.5 space-y-2.5">
            <div>
              <div className="flex items-center justify-between text-[11px] text-forest-100/80">
                <span>Master Volume</span>
                <span className="font-mono tabular-nums">{Math.round(audio.masterVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={audio.masterVolume}
                onChange={(e) => setAudio({ masterVolume: Number(e.target.value) })}
                className="mt-1 w-full accent-emerald-400"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] text-forest-100/80">
                <span>Ambient Volume</span>
                <span className="font-mono tabular-nums">{Math.round(audio.ambientVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={audio.ambientVolume}
                onChange={(e) => setAudio({ ambientVolume: Number(e.target.value) })}
                className="mt-1 w-full accent-emerald-400"
              />
            </div>
          </div>

          {/* In-game dimming preference */}
          <label className="mt-3.5 flex cursor-pointer items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-forest-100/80">
            <span>Soften weather during PvZ gameplay</span>
            <input
              type="checkbox"
              checked={dimWeatherInGame}
              onChange={(e) => setDimWeatherInGame(e.target.checked)}
              className="h-4 w-4 rounded accent-emerald-500"
            />
          </label>
        </div>
      ) : null}
    </div>
  );
}

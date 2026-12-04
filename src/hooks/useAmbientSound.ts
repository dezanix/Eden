import { useEffect, useRef } from "react";
import { useAppStore } from "../store/useAppStore";
import type { AsmrTrackId, GlobalWeatherMode } from "../types";

export const ASMR_TRACK_LABELS: Record<AsmrTrackId, string> = {
  auto: "Auto (Follows Weather)",
  "gentle-rain": "Gentle Rain",
  "heavy-rain": "Heavy Rain",
  "rain-window": "Rain on Window",
  "gentle-wind": "Gentle Wind",
  forest: "Forest & Leaves",
  birds: "Songbirds",
  "flowing-water": "Flowing Brook",
  "winter-wind": "Winter Wind",
  "summer-ambience": "Summer Dusk",
};

export function resolveEffectiveTrack(
  track: AsmrTrackId,
  weather: GlobalWeatherMode,
): Exclude<AsmrTrackId, "auto"> {
  if (track !== "auto") return track;
  switch (weather) {
    case "rain":
      return "gentle-rain";
    case "sunshine":
      return "birds";
    case "snow":
      return "winter-wind";
    case "mist":
      return "gentle-wind";
    case "clear":
    default:
      return "forest";
  }
}

function createSeamlessPinkNoiseBuffer(ctx: AudioContext, seconds = 4): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * seconds);
  const buffer = ctx.createBuffer(2, length, sampleRate);
  const crossfadeSamples = Math.min(Math.floor(sampleRate * 0.25), Math.floor(length / 6));

  for (let ch = 0; ch < 2; ch += 1) {
    const channel = buffer.getChannelData(ch);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;

    // Generate extra samples at the end so we can smoothly crossfade start and tail
    const raw = new Float32Array(length + crossfadeSamples);
    for (let i = 0; i < raw.length; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.085;
      b6 = white * 0.115926;
      raw[i] = Math.max(-0.95, Math.min(0.95, pink));
    }

    for (let i = 0; i < length; i += 1) {
      if (i < crossfadeSamples) {
        const t = i / crossfadeSamples;
        const tail = raw[length + i];
        channel[i] = raw[i] * t + tail * (1 - t);
      } else {
        channel[i] = raw[i];
      }
    }
  }
  return buffer;
}

interface ActiveGraph {
  ctx: AudioContext;
  masterGain: GainNode;
  cleanup: () => void;
}

export function useAmbientSound() {
  const audio = useAppStore((s) => s.audio);
  const weatherMode = useAppStore((s) => s.weatherMode);

  const effectiveTrack = resolveEffectiveTrack(audio.track, weatherMode);
  const targetVolume = audio.enabled ? audio.masterVolume * audio.ambientVolume * 0.55 : 0;

  const graphRef = useRef<ActiveGraph | null>(null);
  const volumeRef = useRef(targetVolume);
  volumeRef.current = targetVolume;

  useEffect(() => {
    if (!audio.enabled || volumeRef.current <= 0.001) {
      const prev = graphRef.current;
      if (prev) {
        prev.masterGain.gain.setTargetAtTime(0, prev.ctx.currentTime, 0.18);
        const timer = window.setTimeout(() => {
          prev.cleanup();
          prev.ctx.close().catch(() => undefined);
        }, 420);
        graphRef.current = null;
        return () => window.clearTimeout(timer);
      }
      return;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.setTargetAtTime(volumeRef.current, ctx.currentTime, 0.45);
    masterGain.connect(ctx.destination);

    const noiseBuffer = createSeamlessPinkNoiseBuffer(ctx, 4);
    const disposers: (() => void)[] = [];
    const intervals: number[] = [];

    const addNoiseLayer = (
      filterType: BiquadFilterType,
      freq: number,
      q: number,
      gainLevel: number,
      lfoRate = 0,
      lfoDepth = 0,
    ) => {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.value = freq;
      filter.Q.value = q;

      const layerGain = ctx.createGain();
      layerGain.gain.value = gainLevel;

      src.connect(filter);
      filter.connect(layerGain);
      layerGain.connect(masterGain);
      src.start(0);

      let lfo: OscillatorNode | null = null;
      if (lfoRate > 0 && lfoDepth > 0) {
        lfo = ctx.createOscillator();
        lfo.type = "sine";
        lfo.frequency.value = lfoRate;
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = lfoDepth;
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        lfo.start();
      }

      disposers.push(() => {
        try {
          src.stop();
          lfo?.stop();
        } catch {
          // ignore already stopped
        }
      });
    };

    const scheduleDroplets = (minDelayMs: number, maxDelayMs: number, minFreq: number, maxFreq: number, level: number) => {
      let stopped = false;
      const spawn = () => {
        if (stopped || ctx.state !== "running") return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const f = minFreq + Math.random() * (maxFreq - minFreq);
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now);
        osc.frequency.exponentialRampToValueAtTime(f * 1.45, now + 0.045);

        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(level * (0.5 + Math.random() * 0.5), now + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

        osc.connect(g);
        g.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.1);
      };
      const id = window.setInterval(() => {
        if (Math.random() < 0.72) spawn();
      }, minDelayMs + Math.random() * (maxDelayMs - minDelayMs));
      intervals.push(id);
      disposers.push(() => {
        stopped = true;
      });
    };

    const scheduleSongbirds = () => {
      const id = window.setInterval(() => {
        if (ctx.state !== "running" || Math.random() > 0.58) return;
        const now = ctx.currentTime;
        const notes = 2 + Math.floor(Math.random() * 3);
        const baseFreq = 1950 + Math.random() * 1450;
        for (let i = 0; i < notes; i += 1) {
          const t = now + i * (0.09 + Math.random() * 0.05);
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "sine";
          const f0 = baseFreq * (1 + (Math.random() - 0.4) * 0.2);
          osc.frequency.setValueAtTime(f0, t);
          osc.frequency.exponentialRampToValueAtTime(f0 * (1.16 + Math.random() * 0.14), t + 0.045);
          osc.frequency.exponentialRampToValueAtTime(f0 * 0.94, t + 0.095);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.032, t + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
          osc.connect(g);
          g.connect(masterGain);
          osc.start(t);
          osc.stop(t + 0.12);
        }
      }, 2400);
      intervals.push(id);
    };

    const scheduleCrickets = () => {
      const id = window.setInterval(() => {
        if (ctx.state !== "running" || Math.random() > 0.7) return;
        const now = ctx.currentTime;
        const chirps = 3 + Math.floor(Math.random() * 2);
        for (let i = 0; i < chirps; i += 1) {
          const t = now + i * 0.055;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(4150 + Math.random() * 220, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.018, t + 0.012);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
          osc.connect(g);
          g.connect(masterGain);
          osc.start(t);
          osc.stop(t + 0.045);
        }
      }, 1500);
      intervals.push(id);
    };

    switch (effectiveTrack) {
      case "gentle-rain":
        addNoiseLayer("bandpass", 1150, 0.55, 0.55, 0.09, 180);
        addNoiseLayer("lowpass", 340, 0.7, 0.35);
        scheduleDroplets(240, 520, 720, 1550, 0.03);
        break;

      case "heavy-rain":
        addNoiseLayer("lowpass", 2400, 0.6, 0.65, 0.14, 320);
        addNoiseLayer("lowpass", 210, 0.9, 0.52);
        scheduleDroplets(120, 260, 580, 1450, 0.036);
        break;

      case "rain-window":
        addNoiseLayer("lowpass", 620, 0.85, 0.62, 0.07, 90);
        addNoiseLayer("lowpass", 190, 0.9, 0.44);
        scheduleDroplets(220, 480, 950, 2100, 0.025);
        break;

      case "gentle-wind":
        addNoiseLayer("bandpass", 420, 1.35, 0.55, 0.11, 210);
        addNoiseLayer("lowpass", 260, 0.7, 0.28);
        break;

      case "forest":
        addNoiseLayer("bandpass", 520, 1.1, 0.42, 0.09, 170);
        addNoiseLayer("bandpass", 1800, 0.8, 0.16, 0.15, 280);
        scheduleSongbirds();
        break;

      case "birds":
        addNoiseLayer("bandpass", 680, 0.9, 0.25, 0.08, 130);
        scheduleSongbirds();
        break;

      case "flowing-water":
        addNoiseLayer("bandpass", 780, 1.2, 0.45, 0.24, 240);
        addNoiseLayer("bandpass", 1650, 1.4, 0.24, 0.37, 360);
        scheduleDroplets(170, 380, 520, 1180, 0.028);
        break;

      case "winter-wind":
        addNoiseLayer("bandpass", 560, 2.8, 0.48, 0.13, 280);
        addNoiseLayer("lowpass", 230, 0.8, 0.42);
        break;

      case "summer-ambience":
        addNoiseLayer("bandpass", 480, 1.0, 0.32, 0.07, 110);
        scheduleCrickets();
        break;
    }

    const cleanup = () => {
      intervals.forEach((id) => window.clearInterval(id));
      disposers.forEach((fn) => fn());
    };

    graphRef.current = { ctx, masterGain, cleanup };

    const unlock = () => {
      if (ctx.state === "suspended") {
        void ctx.resume().catch(() => undefined);
      }
    };
    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      try {
        masterGain.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
      } catch {
        // ignore
      }
      window.setTimeout(() => {
        cleanup();
        ctx.close().catch(() => undefined);
      }, 220);
      if (graphRef.current?.ctx === ctx) {
        graphRef.current = null;
      }
    };
  }, [audio.enabled, effectiveTrack]);

  useEffect(() => {
    const graph = graphRef.current;
    if (!graph) return;
    graph.masterGain.gain.setTargetAtTime(targetVolume, graph.ctx.currentTime, 0.14);
  }, [targetVolume]);
}

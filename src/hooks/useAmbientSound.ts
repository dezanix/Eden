import { useEffect, useRef } from "react";
import { useAppStore } from "../store/useAppStore";

interface Engine {
  ctx: AudioContext;
  gain: GainNode;
}

export function useAmbientSound() {
  const sound = useAppStore((s) => s.sound);
  const soundRef = useRef(sound);
  soundRef.current = sound;
  const engineRef = useRef<Engine | null>(null);

  useEffect(() => {
    const { enabled, volume, ambience } = soundRef.current;
    const active = enabled && volume > 0;

    if (!active) {
      engineRef.current?.ctx.close().catch(() => undefined);
      engineRef.current = null;
      return;
    }

    let cancelled = false;
    const ctx = new AudioContext();
    const gain = ctx.createGain();
    gain.gain.value = volume;
    gain.connect(ctx.destination);

    const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = ambience === "night" ? 420 : ambience === "tropical" ? 900 : 1100;
    src.connect(filter);
    filter.connect(gain);
    src.start();

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 0.05;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    lfo.start();

    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = ambience === "night" ? 98 : 110;
    const oscGain = ctx.createGain();
    oscGain.gain.value = 0.05;
    osc.connect(oscGain);
    oscGain.connect(gain);
    osc.start();

    engineRef.current = { ctx, gain };
    return () => {
      cancelled = true;
      window.clearTimeout(ctx.close ? undefined : undefined);
      ctx.close().catch(() => undefined);
      engineRef.current = null;
    };
  }, [sound.enabled, sound.volume, sound.ambience]);

  useEffect(() => {
    if (!sound.enabled || sound.volume <= 0) return;
    const unlock = () => {
      engineRef.current?.ctx.resume().catch(() => undefined);
    };
    window.addEventListener("pointerdown", unlock);
    return () => window.removeEventListener("pointerdown", unlock);
  }, [sound.enabled, sound.volume]);
}

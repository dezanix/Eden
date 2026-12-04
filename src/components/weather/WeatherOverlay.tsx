import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useAppStore } from "../../store/useAppStore";
import type { GlobalWeatherMode } from "../../types";

interface RainDrop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  alpha: number;
  layer: 0 | 1 | 2;
}

interface GlassDroplet {
  x: number;
  y: number;
  r: number;
  vy: number;
  trickle: boolean;
  trailLen: number;
  alpha: number;
  life: number;
  maxLife: number;
}

interface SplashDrop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  radius: number;
}

interface WaterRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface SnowFlake {
  x: number;
  y: number;
  vy: number;
  radius: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  rot: number;
  rotSpeed: number;
  alpha: number;
  layer: 0 | 1 | 2;
  crystal: boolean;
}

interface SunMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  alpha: number;
  isPetal: boolean;
  rot: number;
  rotSpeed: number;
}

interface FireflyMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  radius: number;
}

interface MistBank {
  x: number;
  y: number;
  rx: number;
  ry: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  layer: 0 | 1 | 2;
}

interface MistDroplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
}

function drawCrystalFlake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rot: number,
  alpha: number,
  strokeColor: string,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = Math.max(0.85, radius * 0.16);
  ctx.lineCap = "round";

  for (let a = 0; a < 6; a += 1) {
    ctx.save();
    ctx.rotate((a * Math.PI) / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius);
    // Side dendritic branches
    ctx.moveTo(0, -radius * 0.55);
    ctx.lineTo(-radius * 0.28, -radius * 0.78);
    ctx.moveTo(0, -radius * 0.55);
    ctx.lineTo(radius * 0.28, -radius * 0.78);
    ctx.stroke();
    ctx.restore();
  }

  ctx.fillStyle = strokeColor;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export default function WeatherOverlay() {
  const weatherMode = useAppStore((s) => s.weatherMode);
  const dimWeatherInGame = useAppStore((s) => s.dimWeatherInGame);
  const theme = useAppStore((s) => s.theme);
  const { pathname } = useLocation();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetModeRef = useRef<GlobalWeatherMode>(weatherMode);
  const isInPvzRef = useRef(false);
  const themeRef = useRef(theme);

  targetModeRef.current = weatherMode;
  isInPvzRef.current = pathname.startsWith("/games/plants-vs-zombies") && dimWeatherInGame;
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(1.5, window.devicePixelRatio || 1);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Reusable pre-rendered soft glow sprites for fireflies (avoids per-frame gradient allocations)
    const createGlowSprite = (rgb: string) => {
      const sprite = document.createElement("canvas");
      sprite.width = 48;
      sprite.height = 48;
      const sctx = sprite.getContext("2d");
      if (sctx) {
        const g = sctx.createRadialGradient(24, 24, 0, 24, 24, 24);
        g.addColorStop(0, `rgba(${rgb}, 0.72)`);
        g.addColorStop(0.42, `rgba(${rgb}, 0.25)`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        sctx.fillStyle = g;
        sctx.fillRect(0, 0, 48, 48);
      }
      return sprite;
    };
    const darkFireflySprite = createGlowSprite("186, 240, 200");
    const lightFireflySprite = createGlowSprite("47, 113, 80");

    // Environmental state machine
    let rainIntensity = targetModeRef.current === "rain" ? 1 : 0;
    let waterLevel = targetModeRef.current === "rain" ? 0.55 : 0;
    let snowIntensity = targetModeRef.current === "snow" ? 1 : 0;
    let snowLevel = targetModeRef.current === "snow" ? 0.5 : 0;
    let sunIntensity = targetModeRef.current === "sunshine" ? 1 : 0;
    let mistIntensity = targetModeRef.current === "mist" ? 1 : 0;
    let clearIntensity = targetModeRef.current === "clear" ? 1 : 0;
    let visibilityGain = isInPvzRef.current ? 0.28 : 1;
    let thunderFlash = 0;
    let nextThunderTimer = 6 + Math.random() * 10;

    const raindrops: RainDrop[] = [];
    const glassDroplets: GlassDroplet[] = [];
    const splashes: SplashDrop[] = [];
    const ripples: WaterRipple[] = [];
    const snowflakes: SnowFlake[] = [];
    const sunMotes: SunMote[] = [];
    const mistBanks: MistBank[] = Array.from({ length: 18 }, (_, idx) => {
      const layer = (idx % 3) as 0 | 1 | 2;
      const dir = idx % 2 === 0 ? 1 : -1;
      return {
        x: Math.random() * (width + 480) - 240,
        y: layer === 2 ? height * (0.58 + Math.random() * 0.42) : height * (0.12 + Math.random() * 0.8),
        rx: 240 + layer * 110 + Math.random() * 180,
        ry: 95 + layer * 45 + Math.random() * 75,
        vx: dir * (4.5 + layer * 3.8 + Math.random() * 4.5),
        vy: (Math.random() - 0.5) * 1.4,
        alpha: layer === 2 ? 0.16 : layer === 1 ? 0.12 : 0.085,
        phase: Math.random() * Math.PI * 2,
        layer,
      };
    });
    const mistDroplets: MistDroplet[] = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 3.5 + Math.random() * 6.5,
      vy: (Math.random() - 0.5) * 2.4,
      radius: 1.0 + Math.random() * 2.1,
      alpha: 0.14 + Math.random() * 0.22,
      phase: Math.random() * Math.PI * 2,
    }));
    const fireflies: FireflyMote[] = Array.from({ length: 14 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 14,
      vy: -4 - Math.random() * 10,
      phase: Math.random() * Math.PI * 2,
      radius: 1.4 + Math.random() * 1.8,
    }));

    const snowSparkles = Array.from({ length: 56 }, () => ({
      nx: Math.random(),
      ny: Math.random(),
      phase: Math.random() * Math.PI * 2,
      speed: 1.4 + Math.random() * 2.4,
    }));

    const spawnRainDrop = (randomY = false) => {
      const r = Math.random();
      const layer: 0 | 1 | 2 = r < 0.42 ? 0 : r < 0.8 ? 1 : 2;
      raindrops.push({
        x: Math.random() * (width + 220) - 90,
        y: randomY ? Math.random() * height : -28 - Math.random() * 70,
        vx: -1.35 - layer * 0.55,
        vy: layer === 2 ? 19 + Math.random() * 5 : layer === 1 ? 14 + Math.random() * 4 : 9.5 + Math.random() * 3,
        len: layer === 2 ? 32 + Math.random() * 16 : layer === 1 ? 22 + Math.random() * 10 : 13 + Math.random() * 6,
        alpha: layer === 2 ? 0.56 : layer === 1 ? 0.36 : 0.2,
        layer,
      });
    };

    const spawnGlassDroplet = () => {
      const trickle = Math.random() < 0.38;
      glassDroplets.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.78,
        r: trickle ? 2.1 + Math.random() * 1.6 : 1.1 + Math.random() * 1.4,
        vy: trickle ? 12 + Math.random() * 24 : 0.8 + Math.random() * 1.5,
        trickle,
        trailLen: trickle ? 14 + Math.random() * 22 : 0,
        alpha: 0.26 + Math.random() * 0.28,
        life: 0,
        maxLife: 3.5 + Math.random() * 4.5,
      });
    };

    const spawnSnowFlake = (randomY = false) => {
      const r = Math.random();
      const layer: 0 | 1 | 2 = r < 0.45 ? 0 : r < 0.82 ? 1 : 2;
      const crystal = layer === 2 && Math.random() < 0.55;
      snowflakes.push({
        x: Math.random() * (width + 80) - 40,
        y: randomY ? Math.random() * height : -14 - Math.random() * 32,
        vy: layer === 2 ? 1.7 + Math.random() * 0.7 : layer === 1 ? 1.1 + Math.random() * 0.5 : 0.55 + Math.random() * 0.35,
        radius: crystal
          ? 5.2 + Math.random() * 3.2
          : layer === 2
            ? 3.6 + Math.random() * 1.8
            : layer === 1
              ? 2.2 + Math.random() * 1.2
              : 1.2 + Math.random() * 0.8,
        swayAmp: 0.35 + layer * 0.28,
        swaySpeed: 0.7 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 1.1,
        alpha: layer === 2 ? 0.86 : layer === 1 ? 0.62 : 0.38,
        layer,
        crystal,
      });
    };

    const spawnSunMote = () => {
      const isPetal = Math.random() < 0.18;
      sunMotes.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.92,
        vx: (Math.random() - 0.28) * (isPetal ? 0.16 : 0.085),
        vy: isPetal ? 0.075 + Math.random() * 0.1 : -0.055 - Math.random() * 0.09,
        radius: isPetal ? 2.8 + Math.random() * 1.9 : 1.1 + Math.random() * 2.1,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.24 + Math.random() * 0.36,
        isPetal,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.45,
      });
    };

    // Warm seed particles so active mode renders richly immediately on load
    if (targetModeRef.current === "rain") {
      for (let i = 0; i < (prefersReducedMotion ? 24 : 95); i += 1) spawnRainDrop(true);
      for (let i = 0; i < 16; i += 1) spawnGlassDroplet();
    } else if (targetModeRef.current === "snow") {
      for (let i = 0; i < (prefersReducedMotion ? 26 : 90); i += 1) spawnSnowFlake(true);
    } else if (targetModeRef.current === "sunshine") {
      for (let i = 0; i < (prefersReducedMotion ? 16 : 48); i += 1) spawnSunMote();
    }

    let rafId = 0;
    let startDelayId = 0;
    let lastTime = performance.now();
    let lastDrawTime = 0;
    let paused = document.hidden;
    let disposed = false;

    const scheduleNext = () => {
      if (disposed || paused || rafId !== 0) return;
      rafId = window.requestAnimationFrame(stepAndDraw);
    };

    const onVisibilityChange = () => {
      paused = document.hidden;
      if (paused && rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!paused) {
        lastTime = performance.now();
        lastDrawTime = 0;
        scheduleNext();
      }
    };

    const stepAndDraw = (now: number) => {
      rafId = 0;
      if (disposed || paused) return;

      const isSteadyClear =
        targetModeRef.current === "clear" &&
        rainIntensity <= 0.01 &&
        snowIntensity <= 0.01 &&
        sunIntensity <= 0.01 &&
        mistIntensity <= 0.01 &&
        raindrops.length === 0 &&
        snowflakes.length === 0;

      // Throttle idle ambient firefly drift in Clear mode to ~30fps
      if (isSteadyClear && lastDrawTime > 0 && now - lastDrawTime < 32) {
        scheduleNext();
        return;
      }
      lastDrawTime = now;

      const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      const dt = prefersReducedMotion ? rawDt * 0.2 : rawDt;
      lastTime = now;
      const tSec = now * 0.001;

      const mode = targetModeRef.current;
      const targetVis = isInPvzRef.current ? 0.3 : 1;
      visibilityGain += (targetVis - visibilityGain) * Math.min(1, rawDt * 4.5);

      rainIntensity += ((mode === "rain" ? 1 : 0) - rainIntensity) * Math.min(1, rawDt * 2.5);
      snowIntensity += ((mode === "snow" ? 1 : 0) - snowIntensity) * Math.min(1, rawDt * 2.0);
      sunIntensity += ((mode === "sunshine" ? 1 : 0) - sunIntensity) * Math.min(1, rawDt * 1.2);
      mistIntensity += ((mode === "mist" ? 1 : 0) - mistIntensity) * Math.min(1, rawDt * 1.1);
      clearIntensity += ((mode === "clear" ? 1 : 0) - clearIntensity) * Math.min(1, rawDt * 1.6);

      if (mode === "rain") {
        waterLevel = Math.min(1, waterLevel + rawDt * 0.14);
        nextThunderTimer -= rawDt;
        if (nextThunderTimer <= 0) {
          thunderFlash = 0.075;
          nextThunderTimer = 8 + Math.random() * 14;
        }
      } else {
        const evapRate = raindrops.length > 0 ? 0.04 : 0.16;
        waterLevel = Math.max(0, waterLevel - rawDt * evapRate);
      }
      thunderFlash = Math.max(0, thunderFlash - rawDt * 0.24);

      if (mode === "snow") {
        snowLevel = Math.min(1, snowLevel + rawDt * 0.1);
      } else {
        const meltRate = snowflakes.length > 0 ? 0.035 : 0.14;
        snowLevel = Math.max(0, snowLevel - rawDt * meltRate);
      }

      ctx.clearRect(0, 0, width, height);
      const isLightTheme = themeRef.current === "light";

      // 0. CLEAR: Subtle serene botanical firefly motes using cached glow sprite
      if (clearIntensity > 0.01) {
        const sprite = isLightTheme ? lightFireflySprite : darkFireflySprite;
        const baseAlpha = clearIntensity * visibilityGain * (isLightTheme ? 0.55 : 0.8);
        ctx.save();
        for (const f of fireflies) {
          f.x += (f.vx + Math.sin(tSec * 0.7 + f.phase) * 8) * dt;
          f.y += f.vy * dt;
          if (f.y < -16) {
            f.y = height + 14;
            f.x = Math.random() * width;
          }
          if (f.x < -16) f.x = width + 14;
          if (f.x > width + 16) f.x = -14;
          const pulse = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(tSec * 2.1 + f.phase));
          const size = f.radius * 10;
          ctx.globalAlpha = baseAlpha * pulse;
          ctx.drawImage(sprite, f.x - size * 0.5, f.y - size * 0.5, size, size);
        }
        ctx.restore();
      }

      // 1. SUNSHINE: Realistic slow-drifting solar angle, soft corona, volumetric rays & floating pollen
      if (sunIntensity > 0.008) {
        ctx.save();
        ctx.globalAlpha = sunIntensity * visibilityGain;

        const slowDriftX = Math.sin(tSec * 0.09) * width * 0.04;
        const slowDriftY = Math.cos(tSec * 0.07) * height * 0.025;
        const sunOriginX = width * 0.87 + slowDriftX;
        const sunOriginY = height * 0.04 + slowDriftY;

        // Warm atmospheric solar scattering wash
        const sunHalo = ctx.createRadialGradient(
          sunOriginX,
          sunOriginY,
          8,
          sunOriginX - width * 0.03,
          sunOriginY + height * 0.04,
          Math.max(width, height) * 0.92,
        );
        sunHalo.addColorStop(0, isLightTheme ? "rgba(255, 232, 138, 0.44)" : "rgba(255, 226, 140, 0.34)");
        sunHalo.addColorStop(0.24, isLightTheme ? "rgba(255, 224, 136, 0.22)" : "rgba(242, 206, 118, 0.16)");
        sunHalo.addColorStop(0.65, "rgba(245, 210, 120, 0.05)");
        sunHalo.addColorStop(1, "rgba(255, 224, 130, 0)");
        ctx.fillStyle = sunHalo;
        ctx.fillRect(0, 0, width, height);

        // Softly diffused warm solar bloom with dreamy optical blur
        ctx.save();
        ctx.filter = "blur(28px)";
        const corePulse = 0.9 + 0.1 * Math.sin(tSec * 0.25);
        const corona = ctx.createRadialGradient(sunOriginX, sunOriginY, 6, sunOriginX, sunOriginY, 240 * corePulse);
        corona.addColorStop(0, "rgba(255, 250, 220, 0.44)");
        corona.addColorStop(0.35, "rgba(255, 226, 145, 0.22)");
        corona.addColorStop(0.7, "rgba(255, 226, 145, 0.07)");
        corona.addColorStop(1, "rgba(255, 226, 145, 0)");
        ctx.fillStyle = corona;
        ctx.fillRect(0, 0, width, height);

        // Secondary soft horizon bounce
        const leftBounce = ctx.createRadialGradient(width * 0.08, height * 0.1, 10, width * 0.08, height * 0.1, width * 0.52);
        leftBounce.addColorStop(0, "rgba(255, 236, 172, 0.12)");
        leftBounce.addColorStop(1, "rgba(255, 236, 172, 0)");
        ctx.fillStyle = leftBounce;
        ctx.fillRect(0, 0, width, height);

        // Blurred volumetric sunbeams
        ctx.filter = "blur(36px)";
        const angleDrift = Math.sin(tSec * 0.11) * 0.045;
        const rays = [
          { ox: sunOriginX + width * 0.07, oy: -60, angle: 2.34 + angleDrift, spread: 0.2, len: Math.max(width, height) * 1.28, alpha: 0.14 },
          { ox: sunOriginX, oy: -65, angle: 2.26 + angleDrift * 0.85, spread: 0.16, len: Math.max(width, height) * 1.18, alpha: 0.12 },
          { ox: sunOriginX - width * 0.09, oy: -55, angle: 2.18 + angleDrift * 1.1, spread: 0.14, len: Math.max(width, height) * 1.08, alpha: 0.09 },
          { ox: sunOriginX - width * 0.2, oy: -45, angle: 2.12 + angleDrift * 0.7, spread: 0.12, len: Math.max(width, height) * 0.96, alpha: 0.065 },
          { ox: width * 0.12 + slowDriftX * 0.4, oy: -50, angle: 0.86 - angleDrift * 0.5, spread: 0.13, len: Math.max(width, height) * 0.85, alpha: 0.065 },
        ];
        for (let i = 0; i < rays.length; i += 1) {
          const r = rays[i];
          const pulse = 0.8 + 0.2 * Math.sin(tSec * 0.22 + i * 1.7);
          const x1 = r.ox + Math.cos(r.angle - r.spread) * r.len;
          const y1 = r.oy + Math.sin(r.angle - r.spread) * r.len;
          const x2 = r.ox + Math.cos(r.angle + r.spread) * r.len;
          const y2 = r.oy + Math.sin(r.angle + r.spread) * r.len;
          const rayGrad = ctx.createLinearGradient(r.ox, r.oy, (x1 + x2) * 0.5, (y1 + y2) * 0.5);
          rayGrad.addColorStop(0, `rgba(255, 242, 184, ${r.alpha * pulse})`);
          rayGrad.addColorStop(0.5, `rgba(248, 218, 134, ${r.alpha * 0.45 * pulse})`);
          rayGrad.addColorStop(1, "rgba(248, 218, 134, 0)");
          ctx.fillStyle = rayGrad;
          ctx.beginPath();
          ctx.moveTo(r.ox, r.oy);
          ctx.lineTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.closePath();
          ctx.fill();
        }

        // Dreamy blurred sunlit optical bokeh orbs
        ctx.filter = "blur(18px)";
        const bokehSpots = [
          { t: 0.24, r: 44, a: 0.055 },
          { t: 0.37, r: 26, a: 0.065 },
          { t: 0.51, r: 58, a: 0.042 },
          { t: 0.65, r: 20, a: 0.05 },
        ];
        for (const bk of bokehSpots) {
          const bx = sunOriginX - width * bk.t * 0.52;
          const by = sunOriginY + height * (0.04 + bk.t * 0.48);
          ctx.fillStyle = `rgba(255, 242, 185, ${bk.a})`;
          ctx.beginPath();
          ctx.arc(bx, by, bk.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        if (mode === "sunshine" && sunMotes.length < 52 && Math.random() < 0.25) {
          spawnSunMote();
        }
        for (let i = sunMotes.length - 1; i >= 0; i -= 1) {
          const m = sunMotes[i];
          m.x += m.vx * 60 * dt + Math.sin(tSec * 0.45 + m.phase) * 0.09;
          m.y += m.vy * 60 * dt + Math.cos(tSec * 0.35 + m.phase) * 0.04;
          m.rot += m.rotSpeed * dt;
          if (m.y < -18 || m.y > height + 18 || m.x < -18 || m.x > width + 18) {
            if (mode === "sunshine") {
              m.y = m.isPetal ? -12 : height * 0.85 + Math.random() * 40;
              m.x = Math.random() * width;
            } else {
              sunMotes.splice(i, 1);
              continue;
            }
          }
          const shimmer = 0.52 + 0.48 * Math.sin(tSec * 0.95 + m.phase);
          if (m.isPetal) {
            ctx.save();
            ctx.translate(m.x, m.y);
            ctx.rotate(m.rot);
            ctx.fillStyle = `rgba(242, 214, 138, ${m.alpha * 0.82})`;
            ctx.beginPath();
            ctx.ellipse(0, 0, m.radius, m.radius * 0.48, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          } else {
            ctx.fillStyle = isLightTheme
              ? `rgba(218, 165, 55, ${m.alpha * shimmer})`
              : `rgba(255, 240, 180, ${m.alpha * shimmer})`;
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      } else {
        sunMotes.length = 0;
      }

      // 1B. MIST: Realistic slow-moving woodland fog & rolling low mist banks
      if (mistIntensity > 0.008) {
        ctx.save();
        ctx.globalAlpha = mistIntensity * visibilityGain;

        // Soft ambient atmospheric mist wash
        const mistVeil = ctx.createLinearGradient(0, 0, 0, height);
        if (isLightTheme) {
          mistVeil.addColorStop(0, "rgba(224, 236, 232, 0.18)");
          mistVeil.addColorStop(0.55, "rgba(232, 242, 238, 0.24)");
          mistVeil.addColorStop(1, "rgba(206, 224, 218, 0.38)");
        } else {
          mistVeil.addColorStop(0, "rgba(182, 214, 206, 0.09)");
          mistVeil.addColorStop(0.55, "rgba(196, 224, 218, 0.14)");
          mistVeil.addColorStop(1, "rgba(168, 204, 198, 0.26)");
        }
        ctx.fillStyle = mistVeil;
        ctx.fillRect(0, 0, width, height);

        // Multi-layered slow drifting fog clouds
        for (const bank of mistBanks) {
          bank.x += bank.vx * dt;
          bank.y += (bank.vy + Math.sin(tSec * 0.18 + bank.phase) * 1.4) * dt;

          if (bank.vx > 0 && bank.x - bank.rx > width + 120) {
            bank.x = -bank.rx - 100;
          } else if (bank.vx < 0 && bank.x + bank.rx < -120) {
            bank.x = width + bank.rx + 100;
          }

          const breathe = 0.85 + 0.15 * Math.sin(tSec * 0.24 + bank.phase);
          const alpha = bank.alpha * breathe * (isLightTheme ? 1.15 : 1);

          ctx.save();
          ctx.translate(bank.x, bank.y);
          ctx.scale(1, bank.ry / bank.rx);
          const grad = ctx.createRadialGradient(0, 0, bank.rx * 0.08, 0, 0, bank.rx);
          if (isLightTheme) {
            grad.addColorStop(0, `rgba(246, 250, 248, ${alpha})`);
            grad.addColorStop(0.5, `rgba(226, 238, 234, ${alpha * 0.55})`);
            grad.addColorStop(1, "rgba(226, 238, 234, 0)");
          } else {
            grad.addColorStop(0, `rgba(218, 238, 234, ${alpha})`);
            grad.addColorStop(0.5, `rgba(186, 216, 210, ${alpha * 0.5})`);
            grad.addColorStop(1, "rgba(168, 204, 198, 0)");
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, bank.rx, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Low ground mist ribbon undulating gently near viewport bottom
        const mistHorizonY = height * 0.78;
        const ribbonGrad = ctx.createLinearGradient(0, mistHorizonY, 0, height);
        ribbonGrad.addColorStop(0, "rgba(210, 232, 226, 0)");
        ribbonGrad.addColorStop(0.55, isLightTheme ? "rgba(235, 245, 242, 0.28)" : "rgba(196, 222, 216, 0.16)");
        ribbonGrad.addColorStop(1, isLightTheme ? "rgba(235, 245, 242, 0.42)" : "rgba(186, 214, 208, 0.28)");
        ctx.fillStyle = ribbonGrad;
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let i = 0; i <= 24; i += 1) {
          const rx = (i / 24) * width;
          const ry = mistHorizonY + Math.sin(rx * 0.004 + tSec * 0.25) * 18 + Math.cos(rx * 0.009 - tSec * 0.18) * 9;
          ctx.lineTo(rx, ry);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fill();

        // Fine suspended mist droplets drifting gently
        for (const md of mistDroplets) {
          md.x += md.vx * dt;
          md.y += (md.vy + Math.sin(tSec * 0.35 + md.phase) * 1.8) * dt;
          if (md.x > width + 12) md.x = -12;
          if (md.y < -12) md.y = height + 12;
          if (md.y > height + 12) md.y = -12;
          const shimmer = 0.55 + 0.45 * Math.sin(tSec * 0.8 + md.phase);
          ctx.fillStyle = isLightTheme
            ? `rgba(120, 158, 152, ${md.alpha * shimmer})`
            : `rgba(226, 244, 240, ${md.alpha * shimmer})`;
          ctx.beginPath();
          ctx.arc(md.x, md.y, md.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      // 2. RAIN: Storm mist, lightning shimmer, 3 raindrop layers, glass droplets, splashes, ripples & shoreline puddles
      if (mode === "rain") {
        const targetSpawn = prefersReducedMotion ? 2 : Math.min(11, Math.max(4, Math.round(width / 190)));
        for (let i = 0; i < targetSpawn; i += 1) {
          if (raindrops.length < 230) spawnRainDrop(false);
        }
        if (glassDroplets.length < 26 && Math.random() < 0.25) {
          spawnGlassDroplet();
        }
      }

      if (raindrops.length > 0 || splashes.length > 0 || glassDroplets.length > 0 || waterLevel > 0.005 || rainIntensity > 0.01) {
        ctx.save();
        ctx.globalAlpha = visibilityGain;

        // Atmospheric slate rain wash + subtle storm cloud gradient at top
        if (rainIntensity > 0.01) {
          const stormGrad = ctx.createLinearGradient(0, 0, 0, height);
          stormGrad.addColorStop(0, `rgba(18, 36, 48, ${0.22 * rainIntensity})`);
          stormGrad.addColorStop(0.55, `rgba(24, 48, 60, ${0.08 * rainIntensity})`);
          stormGrad.addColorStop(1, `rgba(16, 44, 58, ${0.18 * rainIntensity})`);
          ctx.fillStyle = stormGrad;
          ctx.fillRect(0, 0, width, height);

          if (thunderFlash > 0.002) {
            ctx.fillStyle = `rgba(218, 236, 255, ${thunderFlash})`;
            ctx.fillRect(0, 0, width, height);
          }
        }

        const maxWaterHeight = Math.min(54, height * 0.075);
        const currentWaterHeight = maxWaterHeight * waterLevel;
        const waterSurfaceY = height - currentWaterHeight;

        // Organic accumulating water horizon & puddles at viewport bottom
        if (waterLevel > 0.005) {
          const waveGrad = ctx.createLinearGradient(0, waterSurfaceY - 10, 0, height);
          waveGrad.addColorStop(0, `rgba(128, 196, 208, ${0.18 * waterLevel})`);
          waveGrad.addColorStop(0.32, `rgba(48, 118, 138, ${0.34 * waterLevel})`);
          waveGrad.addColorStop(1, `rgba(12, 46, 62, ${0.52 * waterLevel})`);

          ctx.fillStyle = waveGrad;
          ctx.beginPath();
          ctx.moveTo(0, height);
          const steps = 40;
          for (let i = 0; i <= steps; i += 1) {
            const x = (i / steps) * width;
            const organicUndulation =
              Math.sin(x * 0.0085 + tSec * 1.5) * 4 * waterLevel +
              Math.cos(x * 0.022 - tSec * 2.2) * 2.1 * waterLevel;
            ctx.lineTo(x, waterSurfaceY + organicUndulation);
          }
          ctx.lineTo(width, height);
          ctx.closePath();
          ctx.fill();

          // Specular shoreline highlight
          ctx.strokeStyle = `rgba(202, 240, 248, ${0.38 * waterLevel})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          for (let i = 0; i <= steps; i += 1) {
            const x = (i / steps) * width;
            const organicUndulation =
              Math.sin(x * 0.0085 + tSec * 1.5) * 4 * waterLevel +
              Math.cos(x * 0.022 - tSec * 2.2) * 2.1 * waterLevel;
            if (i === 0) ctx.moveTo(x, waterSurfaceY + organicUndulation);
            else ctx.lineTo(x, waterSurfaceY + organicUndulation);
          }
          ctx.stroke();

          // Puddle ellipses near shoreline
          const puddleCount = 6;
          for (let p = 0; p < puddleCount; p += 1) {
            const px = width * (0.08 + p * 0.17) + Math.sin(p * 3.1) * 28;
            const py = height - currentWaterHeight * 0.42;
            const prx = (56 + (p % 3) * 28) * waterLevel;
            const pry = (5 + (p % 2) * 3) * waterLevel;
            ctx.fillStyle = `rgba(182, 232, 242, ${0.14 * waterLevel})`;
            ctx.beginPath();
            ctx.ellipse(px, py, prx, pry, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Expanding water ripples
        for (let i = ripples.length - 1; i >= 0; i -= 1) {
          const rp = ripples[i];
          rp.radius += dt * 32;
          rp.alpha -= dt * 0.58;
          if (rp.alpha <= 0 || rp.radius >= rp.maxRadius) {
            ripples.splice(i, 1);
            continue;
          }
          ctx.strokeStyle = `rgba(206, 242, 250, ${rp.alpha * Math.max(0.3, waterLevel)})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.ellipse(rp.x, rp.y, rp.radius, rp.radius * 0.26, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Glass condensation micro-droplets & trickles
        for (let i = glassDroplets.length - 1; i >= 0; i -= 1) {
          const gd = glassDroplets[i];
          gd.life += dt;
          gd.y += gd.vy * dt;
          if (gd.trickle && Math.random() < 0.03) {
            gd.x += (Math.random() - 0.5) * 2.5;
          }
          const fade = Math.min(1, gd.life * 2) * Math.max(0, 1 - gd.life / gd.maxLife);
          if (gd.life >= gd.maxLife || gd.y > height - currentWaterHeight || mode !== "rain") {
            if (mode !== "rain") gd.life += dt * 1.8;
            if (gd.life >= gd.maxLife || gd.y > height - currentWaterHeight) {
              glassDroplets.splice(i, 1);
              continue;
            }
          }
          if (gd.trickle) {
            ctx.strokeStyle = `rgba(195, 235, 246, ${gd.alpha * 0.35 * fade})`;
            ctx.lineWidth = gd.r * 0.7;
            ctx.beginPath();
            ctx.moveTo(gd.x, gd.y);
            ctx.lineTo(gd.x, gd.y - gd.trailLen);
            ctx.stroke();
          }
          ctx.fillStyle = `rgba(218, 245, 252, ${gd.alpha * fade})`;
          ctx.beginPath();
          ctx.arc(gd.x, gd.y, gd.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Falling raindrops across 3 parallax layers
        ctx.lineCap = "round";
        for (let i = raindrops.length - 1; i >= 0; i -= 1) {
          const d = raindrops[i];
          d.x += d.vx * 60 * dt;
          d.y += d.vy * 60 * dt;

          const hitY = waterLevel > 0.08 ? waterSurfaceY + Math.random() * 10 : height - 4;
          if (d.y >= hitY) {
            if (splashes.length < 85 && Math.random() < 0.58) {
              splashes.push({
                x: d.x,
                y: hitY,
                vx: (Math.random() - 0.5) * 2.8,
                vy: -1.6 - Math.random() * 2.0,
                alpha: 0.55,
                radius: 1.1 + Math.random() * 1.3,
              });
            }
            if (waterLevel > 0.1 && ripples.length < 34 && Math.random() < 0.4) {
              ripples.push({
                x: d.x,
                y: hitY + Math.random() * Math.max(4, currentWaterHeight * 0.45),
                radius: 2,
                maxRadius: 18 + Math.random() * 16,
                alpha: 0.5,
              });
            }
            raindrops.splice(i, 1);
            continue;
          }

          ctx.strokeStyle = isLightTheme
            ? `rgba(42, 92, 126, ${d.alpha * 1.1})`
            : `rgba(192, 232, 246, ${d.alpha})`;
          ctx.lineWidth = d.layer === 2 ? 1.6 : d.layer === 1 ? 1.15 : 0.8;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - d.vx * (d.len * 0.085), d.y - d.len);
          ctx.stroke();
        }

        // Splash droplets
        for (let i = splashes.length - 1; i >= 0; i -= 1) {
          const s = splashes[i];
          s.x += s.vx * 60 * dt;
          s.y += s.vy * 60 * dt;
          s.vy += 0.17 * 60 * dt;
          s.alpha -= dt * 1.45;
          if (s.alpha <= 0) {
            splashes.splice(i, 1);
            continue;
          }
          ctx.fillStyle = isLightTheme ? `rgba(74, 138, 168, ${s.alpha})` : `rgba(210, 244, 252, ${s.alpha})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      // 3. SNOW: Frosted viewport vignette, 3 flake depths with dendritic crystals, accumulating snowpack & sparkles
      if (mode === "snow") {
        if (snowflakes.length < (prefersReducedMotion ? 45 : 165) && Math.random() < 0.82) {
          spawnSnowFlake(false);
        }
      }

      if (snowflakes.length > 0 || snowLevel > 0.005 || snowIntensity > 0.005) {
        ctx.save();
        ctx.globalAlpha = visibilityGain;

        // Crisp frost tint + icy radial edge vignette
        if (snowIntensity > 0.01) {
          ctx.fillStyle = isLightTheme
            ? `rgba(210, 228, 245, ${0.11 * snowIntensity})`
            : `rgba(176, 212, 236, ${0.085 * snowIntensity})`;
          ctx.fillRect(0, 0, width, height);

          const frostEdge = ctx.createRadialGradient(
            width * 0.5,
            height * 0.5,
            Math.min(width, height) * 0.32,
            width * 0.5,
            height * 0.5,
            Math.max(width, height) * 0.72,
          );
          frostEdge.addColorStop(0, "rgba(232, 245, 255, 0)");
          frostEdge.addColorStop(1, `rgba(218, 238, 255, ${0.18 * snowIntensity})`);
          ctx.fillStyle = frostEdge;
          ctx.fillRect(0, 0, width, height);
        }

        // Accumulating drifting snowbank at bottom edge
        if (snowLevel > 0.005) {
          const maxDrift = Math.min(62, height * 0.085);
          const steps = 42;

          ctx.fillStyle = `rgba(210, 228, 244, ${0.48 * snowLevel})`;
          ctx.beginPath();
          ctx.moveTo(0, height);
          for (let i = 0; i <= steps; i += 1) {
            const x = (i / steps) * width;
            const driftH =
              maxDrift *
              snowLevel *
              (0.68 + 0.25 * Math.sin(x * 0.0045 + 1.2) + 0.12 * Math.cos(x * 0.013));
            ctx.lineTo(x, height - driftH);
          }
          ctx.lineTo(width, height);
          ctx.closePath();
          ctx.fill();

          const snowGrad = ctx.createLinearGradient(0, height - maxDrift, 0, height);
          snowGrad.addColorStop(0, `rgba(250, 253, 255, ${0.88 * snowLevel})`);
          snowGrad.addColorStop(1, `rgba(208, 228, 246, ${0.95 * snowLevel})`);
          ctx.fillStyle = snowGrad;
          ctx.beginPath();
          ctx.moveTo(0, height);
          for (let i = 0; i <= steps; i += 1) {
            const x = (i / steps) * width;
            const driftH =
              maxDrift *
              snowLevel *
              (0.54 + 0.28 * Math.cos(x * 0.0055 + 0.4) + 0.14 * Math.sin(x * 0.016));
            ctx.lineTo(x, height - driftH);
          }
          ctx.lineTo(width, height);
          ctx.closePath();
          ctx.fill();

          for (const sp of snowSparkles) {
            const sx = sp.nx * width;
            const sy = height - maxDrift * snowLevel * (0.14 + sp.ny * 0.48);
            const tw = Math.max(0, Math.sin(tSec * sp.speed + sp.phase));
            if (tw > 0.6) {
              ctx.fillStyle = `rgba(255, 255, 255, ${(tw - 0.6) * 2.3 * snowLevel})`;
              ctx.beginPath();
              ctx.arc(sx, sy, 1.45, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        // Falling snowflakes & dendritic crystals
        const flakeStroke = isLightTheme ? "#5f88a8" : "#eef7ff";
        for (let i = snowflakes.length - 1; i >= 0; i -= 1) {
          const f = snowflakes[i];
          f.y += f.vy * 60 * dt;
          f.x += Math.sin(tSec * f.swaySpeed + f.phase) * f.swayAmp * 60 * dt;
          f.rot += f.rotSpeed * dt;

          const floorY = height - snowLevel * 24;
          if (f.y > floorY + 10) {
            snowflakes.splice(i, 1);
            continue;
          }

          if (f.crystal) {
            drawCrystalFlake(ctx, f.x, f.y, f.radius, f.rot, f.alpha, flakeStroke);
          } else {
            ctx.fillStyle = isLightTheme
              ? `rgba(128, 168, 202, ${Math.min(0.88, f.alpha)})`
              : `rgba(242, 249, 255, ${f.alpha})`;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.restore();
      }

      scheduleNext();
    };

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibilityChange);
    // Defer initial weather loop briefly so hydration & LCP paint without main-thread contention
    startDelayId = window.setTimeout(() => {
      lastTime = performance.now();
      scheduleNext();
    }, 320);

    return () => {
      disposed = true;
      window.clearTimeout(startDelayId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45] h-full w-full"
    />
  );
}

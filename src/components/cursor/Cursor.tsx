import { useEffect, useRef } from "react";

type ParticleKind = "petal" | "flower" | "leaf" | "pollen" | "water" | "ripple";

interface Particle {
  active: boolean;
  kind: ParticleKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
  size: number;
  rotation: number;
  spin: number;
  color: string;
}

const POOL_SIZE = 96;
const BOTANICAL_COLORS = ["#b9d4c0", "#57a376", "#d7e8d5", "#e7d294", "#8fb89b", "#f3e5bd"];
const WATER_COLORS = ["#9cd9ea", "#cbeff9", "#57b7d4"];

export default function Cursor() {
  const leafRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const leafEl = leafRef.current;
    const auraEl = auraRef.current;
    const ringEl = ringRef.current;
    const orbitEl = orbitRef.current;
    const canvas = canvasRef.current;
    if (!leafEl || !auraEl || !ringEl || !orbitEl || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pool: Particle[] = Array.from({ length: POOL_SIZE }, () => ({
      active: false,
      kind: "petal",
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      age: 0,
      maxAge: 600,
      size: 4,
      rotation: 0,
      spin: 0,
      color: "#b9d4c0",
    }));

    let cursorX = -120;
    let cursorY = -120;
    let smoothX = -120;
    let smoothY = -120;
    let prevX = -120;
    let prevY = -120;
    let tiltOffset = 0;
    let ringScale = 1;
    let visible = false;
    let hovering = false;
    let flowerHover = false;
    let grabHover = false;
    let textInputHover = false;
    let dragging = false;
    let distanceAccum = 0;
    let raf = 0;
    let lastTime = performance.now();

    const resize = () => {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let needsTick = false;
    const ensureRunning = () => {
      needsTick = true;
      if (raf === 0) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const spawnParticle = (
      kind: ParticleKind,
      x: number,
      y: number,
      vx: number,
      vy: number,
      maxAge: number,
      size: number,
      color: string,
    ) => {
      for (let i = 0; i < POOL_SIZE; i += 1) {
        const p = pool[i];
        if (!p.active) {
          p.active = true;
          p.kind = kind;
          p.x = x;
          p.y = y;
          p.vx = vx;
          p.vy = vy;
          p.age = 0;
          p.maxAge = maxAge;
          p.size = size;
          p.rotation = Math.random() * Math.PI * 2;
          p.spin = (Math.random() - 0.5) * 0.065;
          p.color = color;
          return;
        }
      }
    };

    const spawnBurst = (x: number, y: number, mode: "click" | "plant" | "water") => {
      if (mode === "click") {
        spawnParticle("ripple", x, y, 0, 0, 560, 7, "#dfc888");
        for (let i = 0; i < 7; i += 1) {
          const a = (i / 7) * Math.PI * 2 + Math.random() * 0.35;
          const speed = 0.045 + Math.random() * 0.075;
          spawnParticle(
            i % 3 === 0 ? "pollen" : i % 2 === 0 ? "petal" : "leaf",
            x,
            y,
            Math.cos(a) * speed,
            Math.sin(a) * speed - 0.02,
            680,
            3.5 + Math.random() * 2.4,
            BOTANICAL_COLORS[i % BOTANICAL_COLORS.length],
          );
        }
      } else if (mode === "plant") {
        spawnParticle("ripple", x, y, 0, 0, 660, 9, "#e7d294");
        for (let i = 0; i < 12; i += 1) {
          const a = (i / 12) * Math.PI * 2;
          const speed = 0.07 + Math.random() * 0.12;
          spawnParticle(
            i % 3 === 0 ? "flower" : i % 3 === 1 ? "leaf" : "pollen",
            x,
            y,
            Math.cos(a) * speed,
            Math.sin(a) * speed - 0.03,
            860,
            5 + Math.random() * 3,
            BOTANICAL_COLORS[i % BOTANICAL_COLORS.length],
          );
        }
      } else {
        for (let i = 0; i < 10; i += 1) {
          const spread = (Math.random() - 0.5) * 0.18;
          spawnParticle(
            "water",
            x + (Math.random() - 0.5) * 14,
            y - 8,
            spread,
            0.05 + Math.random() * 0.14,
            720,
            3.5 + Math.random() * 2.5,
            WATER_COLORS[i % WATER_COLORS.length],
          );
        }
      }
    };

    const setCursorVisibility = (show: boolean, showOrbit: boolean) => {
      const val = show ? "1" : "0";
      leafEl.style.opacity = val;
      auraEl.style.opacity = val;
      ringEl.style.opacity = val;
      orbitEl.style.opacity = show && showOrbit ? "1" : "0";
    };

    const onMove = (e: MouseEvent) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
      if (!visible) {
        smoothX = cursorX;
        smoothY = cursorY;
        prevX = cursorX;
        prevY = cursorY;
        visible = true;
        if (!textInputHover && !document.fullscreenElement) {
          setCursorVisibility(true, flowerHover);
        }
      }

      const dx = cursorX - prevX;
      const dy = cursorY - prevY;
      const dist = Math.hypot(dx, dy);
      prevX = cursorX;
      prevY = cursorY;

      if (dist > 0.8) {
        const targetOffset = Math.max(-12, Math.min(12, dx * 0.32 - dy * 0.14));
        tiltOffset += (targetOffset - tiltOffset) * 0.3;
      }

      distanceAccum += dist;
      const threshold = dragging ? 18 : 30;
      if (distanceAccum >= threshold && !textInputHover) {
        distanceAccum = 0;
        const r = Math.random();
        const kind: ParticleKind = r < 0.42 ? "pollen" : r < 0.72 ? "petal" : r < 0.9 ? "leaf" : "flower";
        spawnParticle(
          kind,
          cursorX + 5 + (Math.random() - 0.5) * 8,
          cursorY + 7 + (Math.random() - 0.5) * 8,
          -dx * 0.004 + (Math.random() - 0.5) * 0.022,
          0.018 + Math.random() * 0.03,
          kind === "pollen" ? 950 : 780,
          kind === "flower" ? 5.2 : kind === "pollen" ? 2.1 : 4.2,
          BOTANICAL_COLORS[Math.floor(Math.random() * BOTANICAL_COLORS.length)],
        );
      }
      ensureRunning();
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      textInputHover = Boolean(
        target?.closest?.(
          "input:not([type='range']):not([type='checkbox']):not([type='radio']), textarea, select, [contenteditable='true']",
        ),
      );
      const flowerTarget = target?.closest?.('[data-cursor="flower"]');
      const grabTarget = target?.closest?.('[data-cursor="grab"], [draggable="true"]');
      flowerHover = Boolean(flowerTarget);
      grabHover = Boolean(grabTarget);
      hovering = Boolean(
        flowerTarget ||
          target?.closest?.("a, button, [role='button'], [data-cursor='pointer']"),
      );
      const hiddenBySystem = textInputHover || Boolean(document.fullscreenElement);
      if (visible) {
        setCursorVisibility(!hiddenBySystem, flowerHover);
      }
      if (visible) ensureRunning();
    };

    const onDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      if (!textInputHover) {
        spawnBurst(e.clientX, e.clientY, "click");
      }
      ensureRunning();
    };

    const onUp = () => {
      dragging = false;
      if (visible) ensureRunning();
    };

    const onLeave = () => {
      visible = false;
      hovering = false;
      flowerHover = false;
      grabHover = false;
      textInputHover = false;
      dragging = false;
      setCursorVisibility(false, false);
    };

    const onCustomPlant = (e: Event) => {
      const detail = (e as CustomEvent<{ x?: number; y?: number }>).detail;
      spawnBurst(detail?.x ?? cursorX, detail?.y ?? cursorY, "plant");
      ensureRunning();
    };

    const onCustomWater = (e: Event) => {
      const detail = (e as CustomEvent<{ x?: number; y?: number }>).detail;
      spawnBurst(detail?.x ?? cursorX, detail?.y ?? cursorY, "water");
      ensureRunning();
    };

    const drawParticle = (p: Particle) => {
      const t = p.age / p.maxAge;
      const alpha = Math.max(0, 1 - t * t);
      ctx.save();
      ctx.globalAlpha = alpha * 0.85;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);

      if (p.kind === "ripple") {
        const radius = p.size + t * 30;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.25 * (1 - t);
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.kind === "pollen") {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, p.size * (0.7 + 0.3 * (1 - t)), 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === "water") {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.quadraticCurveTo(p.size * 0.8, 0, 0, p.size);
        ctx.quadraticCurveTo(-p.size * 0.8, 0, 0, -p.size);
        ctx.fill();
      } else if (p.kind === "flower") {
        ctx.fillStyle = p.color;
        for (let i = 0; i < 5; i += 1) {
          const a = (i / 5) * Math.PI * 2;
          ctx.beginPath();
          ctx.ellipse(
            Math.cos(a) * p.size * 0.58,
            Math.sin(a) * p.size * 0.58,
            p.size * 0.44,
            p.size * 0.24,
            a,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
        ctx.fillStyle = "#f2dfa4";
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.22, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Tapered botanical petal or leaf with delicate central vein
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(-p.size, 0);
        ctx.quadraticCurveTo(0, -p.size * (p.kind === "leaf" ? 0.62 : 0.78), p.size, 0);
        ctx.quadraticCurveTo(0, p.size * (p.kind === "leaf" ? 0.62 : 0.78), -p.size, 0);
        ctx.fill();
      }

      ctx.restore();
    };

    let canvasDirty = false;
    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      tiltOffset += (0 - tiltOffset) * Math.min(1, dt * 0.012);
      smoothX += (cursorX - smoothX) * Math.min(1, dt * 0.042);
      smoothY += (cursorY - smoothY) * Math.min(1, dt * 0.042);

      const targetRingScale = dragging ? 0.78 : flowerHover ? 1.36 : hovering ? 1.18 : 1;
      ringScale += (targetRingScale - ringScale) * Math.min(1, dt * 0.018);

      const inFullscreen = Boolean(document.fullscreenElement);
      if (inFullscreen && visible) {
        setCursorVisibility(false, false);
      } else if (!inFullscreen && visible && !textInputHover) {
        setCursorVisibility(true, flowerHover);
      }

      const pointerScale = dragging ? 0.91 : hovering ? 1.08 : grabHover ? 0.96 : 1.0;
      const tilt = dragging ? tiltOffset - 6 : grabHover ? tiltOffset - 4 : tiltOffset;
      const slowRot = (now * 0.022) % 360;

      leafEl.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-2px, -2px) rotate(${tilt.toFixed(1)}deg) scale(${pointerScale})`;
      auraEl.style.transform = `translate3d(${smoothX}px, ${smoothY}px, 0) translate(-50%, -50%) scale(${hovering ? 1.32 : 1})`;
      ringEl.style.transform = `translate3d(${smoothX}px, ${smoothY}px, 0) translate(-50%, -50%) rotate(${slowRot.toFixed(1)}deg) scale(${ringScale.toFixed(3)})`;
      orbitEl.style.transform = `translate3d(${smoothX}px, ${smoothY}px, 0) translate(-50%, -50%) rotate(${(-now * 0.055) % 360}deg)`;

      let activeCount = 0;
      for (let i = 0; i < POOL_SIZE; i += 1) {
        if (pool[i].active) {
          activeCount += 1;
          break;
        }
      }

      if (activeCount > 0 || canvasDirty) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        let remaining = 0;
        for (let i = 0; i < POOL_SIZE; i += 1) {
          const p = pool[i];
          if (!p.active) continue;
          p.age += dt;
          if (p.age >= p.maxAge) {
            p.active = false;
            continue;
          }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rotation += p.spin * dt;
          drawParticle(p);
          remaining += 1;
        }
        canvasDirty = remaining > 0;
        activeCount = remaining;
      }

      const settling =
        Math.abs(cursorX - smoothX) > 0.25 ||
        Math.abs(cursorY - smoothY) > 0.25 ||
        Math.abs(tiltOffset) > 0.15 ||
        Math.abs(targetRingScale - ringScale) > 0.01 ||
        (flowerHover && visible && !inFullscreen);

      if (needsTick && (activeCount > 0 || canvasDirty || settling)) {
        raf = requestAnimationFrame(tick);
      } else {
        needsTick = false;
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    window.addEventListener("blur", onUp);
    window.addEventListener("eden:plant", onCustomPlant);
    window.addEventListener("eden:water", onCustomWater);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("blur", onUp);
      window.removeEventListener("eden:plant", onCustomPlant);
      window.removeEventListener("eden:water", onCustomWater);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      if (raf !== 0) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9997] h-full w-full"
        aria-hidden
      />

      {/* Subtle organic leaf-shadow ambient halo */}
      <div
        ref={auraRef}
        className="pointer-events-none fixed top-0 left-0 z-[9998] h-9 w-9 rounded-full bg-[radial-gradient(circle,rgba(110,168,125,0.14)_0%,rgba(62,139,101,0.08)_50%,rgba(62,139,101,0)_75%)] blur-md transition-opacity duration-200 will-change-transform"
        style={{ opacity: 0, transform: "translate3d(-120px, -120px, 0)" }}
        aria-hidden
      />

      {/* Restrained whisper-thin sage hover ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[9998] h-9 w-9 transition-opacity duration-200 will-change-transform"
        style={{ opacity: 0, transform: "translate3d(-120px, -120px, 0)" }}
        aria-hidden
      >
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <circle
            cx="18"
            cy="18"
            r="14.5"
            stroke="rgba(164,205,174,0.28)"
            strokeWidth="0.75"
          />
        </svg>
      </div>

      {/* Subtle botanical card hover framing */}
      <div
        ref={orbitRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-12 w-12 transition-opacity duration-200 will-change-transform"
        style={{ opacity: 0, transform: "translate3d(-120px, -120px, 0)" }}
        aria-hidden
      >
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <circle
            cx="24"
            cy="24"
            r="20"
            stroke="rgba(155,204,168,0.42)"
            strokeWidth="0.75"
            strokeDasharray="6 6"
          />
        </svg>
      </div>

      {/* Authentic Weathered Tree Stick & Sprouting Leaves Pointer (hotspot aligned at 2, 2) */}
      <div
        ref={leafRef}
        className="pointer-events-none fixed top-0 left-0 z-[10000] origin-[2px_2px] transition-opacity duration-150 will-change-transform"
        style={{ opacity: 0, transform: "translate3d(-120px, -120px, 0)" }}
        aria-hidden
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          className="drop-shadow-[0_3px_6px_rgba(4,14,10,0.68)]"
        >
          <defs>
            {/* Weathered oak/walnut bark gradient (sunlit top edge -> deep bark shadow) */}
            <linearGradient id="eden-bark-main" x1="12" y1="3" x2="8" y2="27" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9d7451" />
              <stop offset="32%" stopColor="#6c492f" />
              <stop offset="72%" stopColor="#462d1b" />
              <stop offset="100%" stopColor="#26170c" />
            </linearGradient>

            {/* Lighter inner sapwood cut at the tip/broken stub */}
            <linearGradient id="eden-sapwood" x1="2" y1="2" x2="7" y2="7" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#d7ba93" />
              <stop offset="65%" stopColor="#a77d54" />
              <stop offset="100%" stopColor="#6c492f" />
            </linearGradient>

            {/* Natural olive-emerald upper leaf */}
            <linearGradient id="eden-real-leaf-a-lit" x1="12" y1="10" x2="26" y2="4" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#356e43" />
              <stop offset="55%" stopColor="#5da169" />
              <stop offset="100%" stopColor="#94c68e" />
            </linearGradient>
            <linearGradient id="eden-real-leaf-a-shade" x1="13" y1="10" x2="25" y2="8" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1d4629" />
              <stop offset="60%" stopColor="#336d43" />
              <stop offset="100%" stopColor="#548c5d" />
            </linearGradient>

            {/* Natural forest-sage lower leaf */}
            <linearGradient id="eden-real-leaf-b-lit" x1="16" y1="17" x2="7" y2="27" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2c603b" />
              <stop offset="55%" stopColor="#4f915c" />
              <stop offset="100%" stopColor="#85b982" />
            </linearGradient>
            <linearGradient id="eden-real-leaf-b-shade" x1="16" y1="17" x2="9" y2="27" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#183c24" />
              <stop offset="60%" stopColor="#2b5d3a" />
              <stop offset="100%" stopColor="#478052" />
            </linearGradient>
          </defs>

          {/* Upper small leaf + slender green-brown petiole stalk from woody node */}
          <g>
            {/* Petiole stem */}
            <path
              d="M11.1 10.6 C12.0 9.8, 12.8 9.2, 13.7 8.9"
              stroke="#1b120a"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M11.1 10.6 C12.0 9.8, 12.8 9.2, 13.7 8.9"
              stroke="#6c7d48"
              strokeWidth="1.05"
              strokeLinecap="round"
            />
            {/* Contrast halo so leaf stays visible on light & dark UI */}
            <path
              d="M13.5 9.0 C14.6 5.2, 19.6 3.5, 24.4 4.7 C22.5 8.6, 17.9 10.9, 13.5 9.0 Z"
              stroke="rgba(8,20,14,0.68)"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M13.5 9.0 C14.6 5.2, 19.6 3.5, 24.4 4.7 C20.4 6.6, 16.9 7.8, 13.5 9.0 Z"
              fill="url(#eden-real-leaf-a-lit)"
            />
            <path
              d="M13.5 9.0 C16.9 7.8, 20.4 6.6, 24.4 4.7 C22.5 8.6, 17.9 10.9, 13.5 9.0 Z"
              fill="url(#eden-real-leaf-a-shade)"
            />
            <path
              d="M13.5 9.0 C14.6 5.2, 19.6 3.5, 24.4 4.7 C22.5 8.6, 17.9 10.9, 13.5 9.0 Z"
              stroke="rgba(224,238,214,0.45)"
              strokeWidth="0.55"
              strokeLinejoin="round"
            />
            {/* Organic midrib & branching leaf veins */}
            <path
              d="M14.0 8.8 C17.1 7.4, 20.1 6.1, 23.0 5.1 M16.6 7.6 L17.3 5.8 M19.0 6.7 L19.8 5.2 M17.5 7.4 L19.2 8.2"
              stroke="rgba(214,234,200,0.48)"
              strokeWidth="0.48"
              strokeLinecap="round"
            />
          </g>

          {/* Lower smaller leaf + slender curved petiole stalk from woody node */}
          <g>
            <path
              d="M17.2 17.4 C16.0 17.9, 14.9 18.6, 14.2 19.3"
              stroke="#1b120a"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M17.2 17.4 C16.0 17.9, 14.9 18.6, 14.2 19.3"
              stroke="#637442"
              strokeWidth="1.05"
              strokeLinecap="round"
            />
            <path
              d="M14.4 19.1 C10.4 19.6, 7.6 22.8, 7.6 26.8 C11.6 26.2, 14.6 23.1, 14.4 19.1 Z"
              stroke="rgba(8,20,14,0.68)"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M14.4 19.1 C10.4 19.6, 7.6 22.8, 7.6 26.8 C9.9 24.0, 12.2 21.5, 14.4 19.1 Z"
              fill="url(#eden-real-leaf-b-lit)"
            />
            <path
              d="M14.4 19.1 C12.2 21.5, 9.9 24.0, 7.6 26.8 C11.6 26.2, 14.6 23.1, 14.4 19.1 Z"
              fill="url(#eden-real-leaf-b-shade)"
            />
            <path
              d="M14.4 19.1 C10.4 19.6, 7.6 22.8, 7.6 26.8 C11.6 26.2, 14.6 23.1, 14.4 19.1 Z"
              stroke="rgba(218,234,210,0.4)"
              strokeWidth="0.52"
              strokeLinejoin="round"
            />
            <path
              d="M14.0 19.5 C12.0 21.6, 10.1 23.7, 8.6 25.7 M12.2 21.5 L10.3 21.3 M10.6 23.3 L9.0 23.5 M11.9 22.1 L12.3 23.8"
              stroke="rgba(205,228,195,0.45)"
              strokeWidth="0.46"
              strokeLinecap="round"
            />
          </g>

          {/* Small dry forked side-twig spur + tiny closed leaf bud */}
          <path
            d="M21.0 20.8 L24.5 19.1 L25.7 17.8"
            stroke="#1d120a"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21.0 20.8 L24.5 19.1 L25.7 17.8"
            stroke="url(#eden-bark-main)"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Tiny closed green-brown bud scale at fork tip */}
          <path
            d="M25.0 18.2 C25.3 16.7, 26.7 15.8, 27.9 16.0 C27.5 17.3, 26.3 18.4, 25.0 18.2 Z"
            fill="#5f864c"
            stroke="#2a381d"
            strokeWidth="0.55"
            strokeLinejoin="round"
          />

          {/* Main gnarly organic tree branch with internode bends, knot collars & splintered wood tip at (2, 2) */}
          <path
            d="M2.0 2.0 L5.4 4.2 C7.3 6.1, 8.9 8.1, 10.7 9.6 L11.8 10.4 C11.9 11.4, 13.7 13.4, 15.6 15.2 L17.3 16.9 C18.1 17.7, 17.6 18.4, 18.5 19.4 C20.4 21.2, 22.8 23.5, 25.8 26.1 L27.3 27.6 L26.0 27.7 L25.3 28.9 L23.5 27.2 C21.1 25.0, 18.9 22.8, 16.9 20.5 C16.3 19.7, 16.6 18.8, 15.7 17.9 C13.8 16.2, 11.7 14.0, 10.0 12.0 C9.3 11.2, 9.7 10.6, 8.8 9.8 C6.9 8.1, 5.2 6.0, 3.3 4.2 Z"
            stroke="rgba(10,16,12,0.78)"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M2.0 2.0 L5.4 4.2 C7.3 6.1, 8.9 8.1, 10.7 9.6 L11.8 10.4 C11.9 11.4, 13.7 13.4, 15.6 15.2 L17.3 16.9 C18.1 17.7, 17.6 18.4, 18.5 19.4 C20.4 21.2, 22.8 23.5, 25.8 26.1 L27.3 27.6 L26.0 27.7 L25.3 28.9 L23.5 27.2 C21.1 25.0, 18.9 22.8, 16.9 20.5 C16.3 19.7, 16.6 18.8, 15.7 17.9 C13.8 16.2, 11.7 14.0, 10.0 12.0 C9.3 11.2, 9.7 10.6, 8.8 9.8 C6.9 8.1, 5.2 6.0, 3.3 4.2 Z"
            fill="url(#eden-bark-main)"
            stroke="rgba(222,202,175,0.42)"
            strokeWidth="0.55"
            strokeLinejoin="round"
          />

          {/* Tapered pale-wood chipped bevel right at tip (2.0, 2.0) — crisp natural click point, no wand gem */}
          <path
            d="M2.1 2.1 L5.3 4.3 L4.4 4.9 L2.1 2.1 Z"
            fill="url(#eden-sapwood)"
          />

          {/* Pale inner wood cross-section at the snapped bottom-right stub */}
          <path
            d="M25.5 27.4 L26.9 27.7 L25.4 28.7 Z"
            fill="#bfa077"
            fillOpacity="0.82"
          />

          {/* Authentic longitudinal bark fissures, knot scars & lenticel grain */}
          <path
            d="M6.2 6.1 C7.8 7.6, 9.1 9.0, 10.4 10.3 M12.2 12.1 C13.9 13.9, 15.3 15.6, 17.0 17.2 M18.7 19.3 C20.6 21.2, 22.6 23.3, 24.8 25.5"
            stroke="#221309"
            strokeWidth="0.6"
            strokeLinecap="round"
          />
          <path
            d="M5.5 4.9 C7.2 6.4, 8.5 7.9, 9.8 9.2 M13.4 13.0 C15.1 14.7, 16.6 16.3, 18.0 17.7 M19.9 20.1 C21.7 21.9, 23.4 23.6, 25.1 25.2"
            stroke="rgba(196,158,118,0.48)"
            strokeWidth="0.5"
            strokeLinecap="round"
          />
          {/* Tiny bark lenticels & woody knot ridges */}
          <path
            d="M8.5 8.9 L9.3 8.4 M14.8 15.8 L15.7 15.2 M21.4 22.9 L22.5 22.1 M10.6 10.7 C11.1 10.3, 11.6 10.4, 11.7 10.9"
            stroke="#1e1108"
            strokeWidth="0.55"
            strokeLinecap="round"
          />
          {/* Subtle natural moss/lichen flecks clinging to the bark crook */}
          <circle cx="13.4" cy="14.9" r="0.65" fill="#6f8d57" fillOpacity="0.78" />
          <circle cx="19.2" cy="21.4" r="0.55" fill="#678550" fillOpacity="0.72" />
        </svg>
      </div>
    </>
  );
}

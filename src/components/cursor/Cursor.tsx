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
const BOTANICAL_COLORS = ["#b9d4c0", "#57a376", "#d7e8d5", "#e7d294", "#8fb89b"];
const WATER_COLORS = ["#9cd9ea", "#cbeff9", "#57b7d4"];

export default function Cursor() {
  const leafRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const leafEl = leafRef.current;
    const auraEl = auraRef.current;
    const orbitEl = orbitRef.current;
    const canvas = canvasRef.current;
    if (!leafEl || !auraEl || !orbitEl || !canvas) return;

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
          p.spin = (Math.random() - 0.5) * 0.08;
          p.color = color;
          return;
        }
      }
    };

    const spawnBurst = (x: number, y: number, mode: "click" | "plant" | "water") => {
      if (mode === "click") {
        spawnParticle("ripple", x, y, 0, 0, 520, 6, "#8fb89b");
        for (let i = 0; i < 6; i += 1) {
          const a = (i / 6) * Math.PI * 2 + Math.random() * 0.4;
          const speed = 0.05 + Math.random() * 0.08;
          spawnParticle(
            i % 2 === 0 ? "petal" : "pollen",
            x,
            y,
            Math.cos(a) * speed,
            Math.sin(a) * speed - 0.02,
            650,
            4 + Math.random() * 2.5,
            BOTANICAL_COLORS[i % BOTANICAL_COLORS.length],
          );
        }
      } else if (mode === "plant") {
        spawnParticle("ripple", x, y, 0, 0, 620, 8, "#e7d294");
        for (let i = 0; i < 12; i += 1) {
          const a = (i / 12) * Math.PI * 2;
          const speed = 0.07 + Math.random() * 0.12;
          spawnParticle(
            i % 3 === 0 ? "flower" : i % 3 === 1 ? "leaf" : "pollen",
            x,
            y,
            Math.cos(a) * speed,
            Math.sin(a) * speed - 0.03,
            850,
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
          leafEl.style.opacity = "1";
          auraEl.style.opacity = "1";
        }
      }

      const dx = cursorX - prevX;
      const dy = cursorY - prevY;
      const dist = Math.hypot(dx, dy);
      prevX = cursorX;
      prevY = cursorY;

      if (dist > 0.8) {
        const targetOffset = Math.max(-11, Math.min(11, dx * 0.34 - dy * 0.14));
        tiltOffset += (targetOffset - tiltOffset) * 0.32;
      }

      distanceAccum += dist;
      const threshold = dragging ? 16 : 28;
      if (distanceAccum >= threshold && !textInputHover) {
        distanceAccum = 0;
        const r = Math.random();
        const kind: ParticleKind = r < 0.42 ? "petal" : r < 0.68 ? "leaf" : r < 0.88 ? "pollen" : "flower";
        spawnParticle(
          kind,
          cursorX + 4 + (Math.random() - 0.5) * 8,
          cursorY + 6 + (Math.random() - 0.5) * 8,
          -dx * 0.004 + (Math.random() - 0.5) * 0.025,
          0.02 + Math.random() * 0.035,
          kind === "pollen" ? 900 : 750,
          kind === "flower" ? 5.5 : kind === "pollen" ? 2.4 : 4.5,
          BOTANICAL_COLORS[Math.floor(Math.random() * BOTANICAL_COLORS.length)],
        );
      }
      ensureRunning();
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      textInputHover = Boolean(target?.closest?.("input:not([type='range']):not([type='checkbox']):not([type='radio']), textarea, select, [contenteditable='true']"));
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
        leafEl.style.opacity = hiddenBySystem ? "0" : "1";
        auraEl.style.opacity = hiddenBySystem ? "0" : "1";
      }
      orbitEl.style.opacity = flowerHover && visible && !hiddenBySystem ? "1" : "0";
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
      leafEl.style.opacity = "0";
      auraEl.style.opacity = "0";
      orbitEl.style.opacity = "0";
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
      const alpha = Math.max(0, 1 - t);
      ctx.save();
      ctx.globalAlpha = alpha * 0.85;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);

      if (p.kind === "ripple") {
        const radius = p.size + t * 28;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.4 * (1 - t);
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
            Math.cos(a) * p.size * 0.6,
            Math.sin(a) * p.size * 0.6,
            p.size * 0.45,
            p.size * 0.25,
            a,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
        ctx.fillStyle = "#e7d294";
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.24, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // petal or leaf
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * (p.kind === "leaf" ? 0.48 : 0.62), 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    let canvasDirty = false;
    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      // Smoothly settle tilt back toward ergonomic resting pointer angle
      tiltOffset += (0 - tiltOffset) * Math.min(1, dt * 0.012);
      smoothX += (cursorX - smoothX) * Math.min(1, dt * 0.045);
      smoothY += (cursorY - smoothY) * Math.min(1, dt * 0.045);

      const inFullscreen = Boolean(document.fullscreenElement);
      if (inFullscreen && visible) {
        leafEl.style.opacity = "0";
        auraEl.style.opacity = "0";
        orbitEl.style.opacity = "0";
      } else if (!inFullscreen && visible && !textInputHover) {
        leafEl.style.opacity = "1";
        auraEl.style.opacity = "1";
      }

      const scale = dragging ? 0.9 : hovering ? 1.12 : grabHover ? 0.96 : 1.0;
      const tilt = dragging ? tiltOffset - 7 : grabHover ? tiltOffset - 4 : tiltOffset;

      leafEl.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-2px, -2px) rotate(${tilt.toFixed(1)}deg) scale(${scale})`;
      auraEl.style.transform = `translate3d(${smoothX}px, ${smoothY}px, 0) translate(-50%, -50%) scale(${hovering ? 1.35 : 1})`;
      orbitEl.style.transform = `translate3d(${smoothX}px, ${smoothY}px, 0) translate(-50%, -50%) rotate(${(now * 0.08) % 360}deg)`;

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
      <div
        ref={auraRef}
        className="pointer-events-none fixed top-0 left-0 z-[9998] h-9 w-9 rounded-full bg-emerald-300/12 blur-md transition-opacity duration-200 will-change-transform"
        style={{ opacity: 0, transform: "translate3d(-120px, -120px, 0)" }}
        aria-hidden
      />
      <div
        ref={orbitRef}
        className="pointer-events-none fixed top-0 left-0 z-[9998] h-11 w-11 transition-opacity duration-200 will-change-transform"
        style={{ opacity: 0, transform: "translate3d(-120px, -120px, 0)" }}
        aria-hidden
      >
        <span className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-gold/90" />
        <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-emerald-200/90" />
      </div>
      <div
        ref={leafRef}
        className="pointer-events-none fixed top-0 left-0 z-[10000] origin-[2px_2px] transition-opacity duration-150 will-change-transform"
        style={{ opacity: 0, transform: "translate3d(-120px, -120px, 0)" }}
        aria-hidden
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          className="drop-shadow-[0_2px_6px_rgba(6,20,16,0.65)]"
        >
          <defs>
            <linearGradient id="eden-twig-grad" x1="2" y1="2" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f2e6cf" />
              <stop offset="28%" stopColor="#b99364" />
              <stop offset="70%" stopColor="#7c5736" />
              <stop offset="100%" stopColor="#4f351e" />
            </linearGradient>
            <linearGradient id="eden-leaf-upper" x1="9" y1="9" x2="20" y2="3" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2f7150" />
              <stop offset="55%" stopColor="#65b884" />
              <stop offset="100%" stopColor="#d7e8d5" />
            </linearGradient>
            <linearGradient id="eden-leaf-lower" x1="13" y1="14" x2="6" y2="23" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1f5c3f" />
              <stop offset="60%" stopColor="#57a376" />
              <stop offset="100%" stopColor="#b9d4c0" />
            </linearGradient>
          </defs>

          {/* Upper small leaf sprouting along the right side of the twig */}
          <path
            d="M10.2 9.4 C11.4 5.2, 16.2 3.3, 20.4 4.1 C19.2 8.1, 15.1 10.6, 10.2 9.4 Z"
            fill="url(#eden-leaf-upper)"
            stroke="rgba(245,243,233,0.72)"
            strokeWidth="0.85"
            strokeLinejoin="round"
          />
          <path
            d="M10.8 9.0 C13.5 7.4, 16.3 5.9, 18.8 4.9"
            stroke="rgba(245,243,233,0.65)"
            strokeWidth="0.65"
            strokeLinecap="round"
          />

          {/* Lower smaller leaf sprouting along the left side of the twig */}
          <path
            d="M14.1 14.3 C9.9 14.9, 6.8 18.2, 6.6 22.1 C10.6 21.8, 14.0 18.8, 14.1 14.3 Z"
            fill="url(#eden-leaf-lower)"
            stroke="rgba(245,243,233,0.68)"
            strokeWidth="0.85"
            strokeLinejoin="round"
          />
          <path
            d="M13.6 14.9 C11.4 17.1, 9.5 19.0, 7.8 20.9"
            stroke="rgba(245,243,233,0.58)"
            strokeWidth="0.6"
            strokeLinecap="round"
          />

          {/* Organic tapered wooden tree stick with pointer tip precisely at (2, 2) */}
          <path
            d="M2.2 2.2 C5.6 5.0, 9.2 8.2, 12.6 11.7 C15.2 14.3, 18.0 17.5, 20.8 21.0 C21.4 21.7, 20.6 22.8, 19.7 22.2 C16.6 19.2, 13.8 16.0, 11.1 13.0 C7.8 9.4, 4.9 6.0, 2.2 2.2 Z"
            fill="url(#eden-twig-grad)"
            stroke="#f5f3e9"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />

          {/* Delicate bark highlight & tiny golden node bud */}
          <path
            d="M4.2 4.3 C7.8 7.5, 11.6 11.3, 15.8 16.1"
            stroke="rgba(255,248,231,0.52)"
            strokeWidth="0.7"
            strokeLinecap="round"
          />
          <circle cx="10.2" cy="9.5" r="1.05" fill="#e7d294" />
        </svg>
      </div>
    </>
  );
}

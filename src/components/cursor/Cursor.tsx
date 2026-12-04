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
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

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
        if (!textInputHover) {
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
      if (visible) {
        leafEl.style.opacity = textInputHover ? "0" : "1";
        auraEl.style.opacity = textInputHover ? "0" : "1";
      }
      orbitEl.style.opacity = flowerHover && visible && !textInputHover ? "1" : "0";
    };

    const onDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      if (!textInputHover) {
        spawnBurst(e.clientX, e.clientY, "click");
      }
    };

    const onUp = () => {
      dragging = false;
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
    };

    const onCustomWater = (e: Event) => {
      const detail = (e as CustomEvent<{ x?: number; y?: number }>).detail;
      spawnBurst(detail?.x ?? cursorX, detail?.y ?? cursorY, "water");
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

    const tick = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      // Smoothly settle tilt back toward ergonomic resting pointer angle
      tiltOffset += (0 - tiltOffset) * Math.min(1, dt * 0.012);
      smoothX += (cursorX - smoothX) * Math.min(1, dt * 0.045);
      smoothY += (cursorY - smoothY) * Math.min(1, dt * 0.045);

      const scale = dragging ? 0.9 : hovering ? 1.12 : grabHover ? 0.96 : 1.0;
      const tilt = dragging ? tiltOffset - 7 : grabHover ? tiltOffset - 4 : tiltOffset;

      leafEl.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-2px, -2px) rotate(${tilt.toFixed(1)}deg) scale(${scale})`;
      auraEl.style.transform = `translate3d(${smoothX}px, ${smoothY}px, 0) translate(-50%, -50%) scale(${hovering ? 1.35 : 1})`;
      orbitEl.style.transform = `translate3d(${smoothX}px, ${smoothY}px, 0) translate(-50%, -50%) rotate(${(now * 0.08) % 360}deg)`;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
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
      }

      raf = requestAnimationFrame(tick);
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
    raf = requestAnimationFrame(tick);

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
      cancelAnimationFrame(raf);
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
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className="drop-shadow-[0_2px_6px_rgba(6,20,16,0.55)]"
        >
          <defs>
            <linearGradient id="eden-pointer-grad" x1="2" y1="2" x2="20" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f5f3e9" />
              <stop offset="32%" stopColor="#8fb89b" />
              <stop offset="100%" stopColor="#176b4d" />
            </linearGradient>
          </defs>
          {/* Ergonomic diagonally tilted botanical pointer silhouette with sharp tip at (2,2) */}
          <path
            d="M2.2 2.2 L19.8 9.6 L12.4 12.1 L9.7 19.6 Z"
            fill="url(#eden-pointer-grad)"
            stroke="#f5f3e9"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          {/* Subtle leaf midrib vein along pointer spine */}
          <path
            d="M3.4 3.4 L12.2 12.0"
            stroke="rgba(255,255,255,0.72)"
            strokeWidth="0.95"
            strokeLinecap="round"
          />
          {/* Delicate botanical petiole accent */}
          <path
            d="M12.4 12.1 L15.6 15.6"
            stroke="#c7b77a"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </>
  );
}

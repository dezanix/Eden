import { useEffect, useRef, useState } from "react";
import {
  type MotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const TOTAL_FRAMES = 149;
const FRAME_BASE_PATH = "/hero%20section";

function getFrameUrl(indexZeroBased: number): string {
  const num = Math.max(1, Math.min(TOTAL_FRAMES, indexZeroBased + 1));
  return `${FRAME_BASE_PATH}/frame-${String(num).padStart(4, "0")}.webp`;
}

function findNearestLoadedFrame(
  frames: Array<HTMLImageElement | null>,
  targetIdx: number,
): HTMLImageElement | null {
  const exact = frames[targetIdx];
  if (exact && exact.complete && exact.naturalWidth > 0) return exact;

  for (let delta = 1; delta < TOTAL_FRAMES; delta += 1) {
    const right = targetIdx + delta;
    if (right < TOTAL_FRAMES) {
      const img = frames[right];
      if (img && img.complete && img.naturalWidth > 0) return img;
    }
    const left = targetIdx - delta;
    if (left >= 0) {
      const img = frames[left];
      if (img && img.complete && img.naturalWidth > 0) return img;
    }
  }
  return null;
}

export default function HeroScrollBackdrop({
  progress,
  textRevealed = true,
}: {
  progress: MotionValue<number>;
  textRevealed?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [isTabletOrDesktop, setIsTabletOrDesktop] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 768px)").matches
      : false,
  );
  const [canvasActive, setCanvasActive] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<Array<HTMLImageElement | null>>(
    Array.from({ length: TOTAL_FRAMES }, () => null),
  );
  const currentFrameRef = useRef<number>(0);

  // Gentle, weighty spring keeps scroll-scrubbing silky and unhurried
  const smoothProgress = useSpring(progress, {
    stiffness: 48,
    damping: 20,
    mass: 1.15,
    restDelta: 0.0004,
  });

  // Track tablet & desktop viewport (disabled on mobile < 768px)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsTabletOrDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Draw the requested frame index onto the DPR-scaled cover canvas
  const drawFrame = (frameIndex: number, zoomBoost = 0) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = findNearestLoadedFrame(framesRef.current, frameIndex);
    if (!img) return;

    const cw = canvas.width;
    const ch = canvas.height;
    if (cw === 0 || ch === 0) return;

    const iw = img.naturalWidth || 768;
    const ih = img.naturalHeight || 443;
    const scale = Math.max(cw / iw, ch / ih) * (1 + zoomBoost);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) * 0.5;
    const dy = (ch - dh) * 0.5;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  };

  // Load poster frame immediately; stream full 149-frame sequence on first scroll/interaction
  useEffect(() => {
    if (!isTabletOrDesktop) return;

    let cancelled = false;
    let startedSequence = false;

    const loadSingleFrame = (idx: number) =>
      new Promise<void>((resolve) => {
        if (framesRef.current[idx]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (cancelled) {
            resolve();
            return;
          }
          framesRef.current[idx] = img;
          if (currentFrameRef.current > 0) {
            drawFrame(
              currentFrameRef.current,
              shouldReduceMotion ? 0 : (currentFrameRef.current / (TOTAL_FRAMES - 1)) * 0.045,
            );
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = getFrameUrl(idx);
      });

    if (shouldReduceMotion) {
      currentFrameRef.current = 148;
      void loadSingleFrame(148);
      return () => {
        cancelled = true;
      };
    }

    const yieldFrame = () =>
      new Promise<void>((resolve) => {
        const w = window as Window & {
          requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        };
        if (typeof w.requestIdleCallback === "function") {
          w.requestIdleCallback(() => resolve(), { timeout: 60 });
        } else {
          window.setTimeout(resolve, 16);
        }
      });

    const startBackgroundSequence = async () => {
      if (startedSequence || cancelled) return;
      startedSequence = true;

      const keyframes: number[] = [];
      const secondary: number[] = [];
      for (let i = 1; i < TOTAL_FRAMES; i += 1) {
        if (i % 3 === 0 || i === TOTAL_FRAMES - 1) keyframes.push(i);
        else secondary.push(i);
      }

      const loadInBatches = async (indices: number[], batchSize: number, idleYield: boolean) => {
        for (let i = 0; i < indices.length; i += batchSize) {
          if (cancelled) return;
          const batch = indices.slice(i, i + batchSize);
          await Promise.all(batch.map((idx) => loadSingleFrame(idx)));
          if (idleYield && !cancelled) await yieldFrame();
        }
      };

      await loadInBatches(keyframes, 6, true);
      await loadInBatches(secondary, 4, true);
    };

    // Poster frame 0 is preloaded in index.html; attach to framesRef for seamless fallback
    void loadSingleFrame(0);

    const triggerSequence = () => {
      void startBackgroundSequence();
    };
    const onKeyIntent = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        triggerSequence();
      }
    };

    window.addEventListener("scroll", triggerSequence, { passive: true, once: true });
    window.addEventListener("wheel", triggerSequence, { passive: true, once: true });
    window.addEventListener("touchstart", triggerSequence, { passive: true, once: true });
    window.addEventListener("keydown", onKeyIntent, { passive: true });

    // If user is already scrolled down on reload, stream immediately
    if (window.scrollY > 10) {
      triggerSequence();
    }

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", triggerSequence);
      window.removeEventListener("wheel", triggerSequence);
      window.removeEventListener("touchstart", triggerSequence);
      window.removeEventListener("keydown", onKeyIntent);
    };
  }, [isTabletOrDesktop, shouldReduceMotion]);

  // Keep canvas crisp across tablet/desktop window resizes
  useEffect(() => {
    if (!isTabletOrDesktop || shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const nextW = Math.max(1, Math.round(parent.clientWidth * dpr));
      const nextH = Math.max(1, Math.round(parent.clientHeight * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      if (currentFrameRef.current > 0) {
        drawFrame(
          currentFrameRef.current,
          (currentFrameRef.current / (TOTAL_FRAMES - 1)) * 0.045,
        );
      }
    };

    resizeCanvas();
    const ro = new ResizeObserver(resizeCanvas);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    return () => ro.disconnect();
  }, [isTabletOrDesktop, shouldReduceMotion]);

  // Map 0 -> 0.78 scroll progress across all 149 frames; keep poster <img> active at rest for fast LCP
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (!isTabletOrDesktop || shouldReduceMotion) return;
    const clamped = Math.max(0, Math.min(1, latest));
    const frameProgress = Math.min(1, clamped / 0.78);
    const nextIdx = Math.round(frameProgress * (TOTAL_FRAMES - 1));
    currentFrameRef.current = nextIdx;

    if (nextIdx > 0 && !canvasActive) {
      setCanvasActive(true);
    } else if (nextIdx === 0 && canvasActive && clamped < 0.002) {
      setCanvasActive(false);
    }

    if (nextIdx > 0) {
      window.requestAnimationFrame(() => {
        drawFrame(nextIdx, clamped * 0.045);
      });
    }
  });

  if (!isTabletOrDesktop) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
    >
      {/* Poster image stays visible at rest for instant LCP and zero canvas overhead before scroll */}
      <img
        src={getFrameUrl(shouldReduceMotion ? 148 : 0)}
        width={768}
        height={443}
        alt=""
        decoding="async"
        fetchPriority="high"
        className={`absolute inset-0 h-full w-full object-cover ${
          canvasActive ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* High-FPS 149-frame scroll-driven canvas activates as soon as portal scrolling begins */}
      {!shouldReduceMotion ? (
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 h-full w-full ${
            canvasActive ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : null}

      {/* Light framing vignette during gate opening; deepens gracefully when hero text arrives */}
      <div
        className={`absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,20,16,0.72)_0%,rgba(6,20,16,0.48)_54%,rgba(6,20,16,0.78)_100%)] transition-opacity duration-500 ${
          textRevealed ? "opacity-100" : "opacity-25"
        }`}
      />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-forest-950/75 via-forest-950/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-forest-950 via-forest-950/55 to-transparent" />
    </div>
  );
}

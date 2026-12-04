import { useCallback, useEffect, useRef, useState } from "react";
import {
  type MotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const TOTAL_FRAMES = 149;
const FRAME_BASE_PATH = "/hero%20section";

type DecodedFrame = ImageBitmap | HTMLImageElement;

function getFrameUrl(indexZeroBased: number): string {
  const num = Math.max(1, Math.min(TOTAL_FRAMES, indexZeroBased + 1));
  return `${FRAME_BASE_PATH}/frame-${String(num).padStart(4, "0")}.webp`;
}

function getFrameDimensions(frame: DecodedFrame): { width: number; height: number } {
  if ("naturalWidth" in frame) {
    return {
      width: frame.naturalWidth || 768,
      height: frame.naturalHeight || 443,
    };
  }
  return {
    width: frame.width || 768,
    height: frame.height || 443,
  };
}

function findNearestLoadedFrame(
  frames: Array<DecodedFrame | null>,
  targetIdx: number,
): DecodedFrame | null {
  const exact = frames[targetIdx];
  if (exact) return exact;

  for (let delta = 1; delta < TOTAL_FRAMES; delta += 1) {
    const left = targetIdx - delta;
    if (left >= 0 && frames[left]) return frames[left];
    const right = targetIdx + delta;
    if (right < TOTAL_FRAMES && frames[right]) return frames[right];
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
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const framesRef = useRef<Array<DecodedFrame | null>>(
    Array.from({ length: TOTAL_FRAMES }, () => null),
  );
  const currentFrameRef = useRef<number>(0);
  const latestProgressRef = useRef<number>(0);
  const drawRafRef = useRef<number | null>(null);
  const lastDrawnKeyRef = useRef<string>("");

  // Responsive, silky spring keeps frame scrubbing fluid without rubber-band lag
  const smoothProgress = useSpring(progress, {
    stiffness: 150,
    damping: 26,
    mass: 0.45,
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

  const drawFrameNow = useCallback((frameIndex: number, zoomBoost = 0, force = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = ctxRef.current ?? canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    ctxRef.current = ctx;

    const cw = canvas.width;
    const ch = canvas.height;
    if (cw === 0 || ch === 0) return;

    const quantizedZoom = Math.round(zoomBoost * 2000);
    const drawKey = `${frameIndex}|${quantizedZoom}|${cw}x${ch}`;
    if (!force && drawKey === lastDrawnKeyRef.current) return;

    const frame = findNearestLoadedFrame(framesRef.current, frameIndex);
    if (!frame) return;

    const { width: iw, height: ih } = getFrameDimensions(frame);
    const scale = Math.max(cw / iw, ch / ih) * (1 + zoomBoost);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) * 0.5;
    const dy = (ch - dh) * 0.5;

    ctx.drawImage(frame, dx, dy, dw, dh);
    lastDrawnKeyRef.current = drawKey;
  }, []);

  const scheduleDraw = useCallback(
    (force = false) => {
      if (force) lastDrawnKeyRef.current = "";
      if (drawRafRef.current !== null) return;
      drawRafRef.current = window.requestAnimationFrame(() => {
        drawRafRef.current = null;
        const idx = currentFrameRef.current;
        const zoom = latestProgressRef.current * 0.045;
        drawFrameNow(idx, zoom, force);
      });
    },
    [drawFrameNow],
  );

  // Pre-decode frames off critical paint path so scrolling plays at steady 60/120fps
  useEffect(() => {
    if (!isTabletOrDesktop) return;

    let cancelled = false;
    let startedSequence = false;
    let idleTimerId: number | null = null;
    const bitmapsToClose: ImageBitmap[] = [];

    const loadSingleFrame = (idx: number) =>
      new Promise<void>((resolve) => {
        if (framesRef.current[idx] || cancelled) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        img.onload = async () => {
          if (cancelled) {
            resolve();
            return;
          }
          try {
            if (typeof createImageBitmap === "function") {
              const bitmap = await createImageBitmap(img);
              if (cancelled) {
                bitmap.close();
                resolve();
                return;
              }
              bitmapsToClose.push(bitmap);
              framesRef.current[idx] = bitmap;
            } else {
              if (typeof img.decode === "function") {
                await img.decode().catch(() => {});
              }
              if (cancelled) {
                resolve();
                return;
              }
              framesRef.current[idx] = img;
            }
          } catch {
            framesRef.current[idx] = img;
          }

          if (!cancelled && currentFrameRef.current > 0 && Math.abs(currentFrameRef.current - idx) <= 3) {
            scheduleDraw(true);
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
        for (const bmp of bitmapsToClose) bmp.close();
      };
    }

    const yieldFrame = () =>
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, 10);
      });

    const startBackgroundSequence = async () => {
      if (startedSequence || cancelled) return;
      startedSequence = true;

      // Load sparse jump anchors first so fast scrollbar drags still land cleanly
      const anchors = new Set<number>();
      for (let i = 15; i < TOTAL_FRAMES; i += 16) anchors.add(i);
      anchors.add(TOTAL_FRAMES - 1);

      // Fill early & sequential frames in forward order so scrub playback never skips every 2/3 frames
      const ordered: number[] = [];
      for (let i = 1; i <= 48; i += 1) {
        if (!anchors.has(i)) ordered.push(i);
      }
      for (const anchor of anchors) ordered.push(anchor);
      for (let i = 49; i < TOTAL_FRAMES - 1; i += 1) {
        if (!anchors.has(i)) ordered.push(i);
      }

      const loadInBatches = async (indices: number[], batchSize: number) => {
        for (let i = 0; i < indices.length; i += batchSize) {
          if (cancelled) return;
          const batch = indices.slice(i, i + batchSize);
          await Promise.all(batch.map((idx) => loadSingleFrame(idx)));
          if (!cancelled) await yieldFrame();
        }
      };

      await loadInBatches(ordered, 8);
    };

    // Poster frame 0 is preloaded in index.html; decode into bitmap right away
    void loadSingleFrame(0);

    const triggerSequence = () => {
      if (idleTimerId !== null) {
        window.clearTimeout(idleTimerId);
        idleTimerId = null;
      }
      void startBackgroundSequence();
    };
    const onKeyIntent = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        triggerSequence();
      }
    };

    window.addEventListener("pointermove", triggerSequence, { passive: true, once: true });
    window.addEventListener("scroll", triggerSequence, { passive: true, once: true });
    window.addEventListener("wheel", triggerSequence, { passive: true, once: true });
    window.addEventListener("touchstart", triggerSequence, { passive: true, once: true });
    window.addEventListener("keydown", onKeyIntent, { passive: true });

    // Start gently warming frames after initial paint settles so scroll is instant even before pointer move
    idleTimerId = window.setTimeout(triggerSequence, 1100);

    if (window.scrollY > 10) {
      triggerSequence();
    }

    return () => {
      cancelled = true;
      if (idleTimerId !== null) window.clearTimeout(idleTimerId);
      if (drawRafRef.current !== null) {
        window.cancelAnimationFrame(drawRafRef.current);
        drawRafRef.current = null;
      }
      window.removeEventListener("pointermove", triggerSequence);
      window.removeEventListener("scroll", triggerSequence);
      window.removeEventListener("wheel", triggerSequence);
      window.removeEventListener("touchstart", triggerSequence);
      window.removeEventListener("keydown", onKeyIntent);
      for (const bmp of bitmapsToClose) bmp.close();
      framesRef.current.fill(null);
    };
  }, [isTabletOrDesktop, shouldReduceMotion, scheduleDraw]);

  // Keep canvas crisp across tablet/desktop window resizes
  useEffect(() => {
    if (!isTabletOrDesktop || shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    ctxRef.current = canvas.getContext("2d", { alpha: false });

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
        drawFrameNow(
          currentFrameRef.current,
          latestProgressRef.current * 0.045,
          true,
        );
      }
    };

    resizeCanvas();
    const ro = new ResizeObserver(resizeCanvas);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    return () => ro.disconnect();
  }, [isTabletOrDesktop, shouldReduceMotion, drawFrameNow]);

  // Map 0 -> 0.78 scroll progress across all 149 pre-decoded frames using single coalesced rAF
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (!isTabletOrDesktop || shouldReduceMotion) return;
    const clamped = Math.max(0, Math.min(1, latest));
    latestProgressRef.current = clamped;
    const frameProgress = Math.min(1, clamped / 0.78);
    const nextIdx = Math.round(frameProgress * (TOTAL_FRAMES - 1));
    currentFrameRef.current = nextIdx;

    if (nextIdx > 0 && !canvasActive) {
      setCanvasActive(true);
    } else if (nextIdx === 0 && canvasActive && clamped < 0.002) {
      setCanvasActive(false);
    }

    if (nextIdx > 0) {
      scheduleDraw();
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

      {/* High-FPS 149-frame pre-decoded canvas activates seamlessly as portal scrolling begins */}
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

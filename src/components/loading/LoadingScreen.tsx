import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const CIRCUMFERENCE = 282.74;
const ACTIVE_DURATION_MS = 820;
const MAX_WALL_MS = 1400;

export default function LoadingScreen() {
  const shouldReduceMotion = useReducedMotion();
  const [animStarted, setAnimStarted] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let startRaf = 0;
    let accumulatedMs = 0;
    let lastTs = 0;
    const mountWallTs = performance.now();

    const targetActiveMs = shouldReduceMotion ? 320 : ACTIVE_DURATION_MS;

    // Wait one clean frame so initial paint establishes cleanly before the bloom animates
    startRaf = window.requestAnimationFrame((ts) => {
      setAnimStarted(true);
      lastTs = ts;

      const tick = (now: number) => {
        const wallElapsed = now - mountWallTs;
        const dt = Math.max(0, Math.min(48, now - lastTs));
        lastTs = now;
        accumulatedMs += dt;

        if (accumulatedMs >= targetActiveMs || wallElapsed >= MAX_WALL_MS) {
          setDone(true);
          return;
        }
        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);
    });

    const safetyTimer = window.setTimeout(() => setDone(true), MAX_WALL_MS + 100);

    return () => {
      window.cancelAnimationFrame(startRaf);
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
    };
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          onClick={() => setDone(true)}
          className="fixed inset-0 z-[10000] flex cursor-pointer items-center justify-center select-none"
          style={{
            background:
              "radial-gradient(120% 90% at 50% 8%, #0d241a 0%, #061410 55%, #030b08 100%)",
          }}
          exit={{
            opacity: 0,
            scale: 1.02,
            transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          <div className="flex flex-col items-center gap-7">
            <div className="relative h-44 w-44">
              {/* Outer rotating botanical arc */}
              <motion.div
                className="absolute inset-0 rounded-full border border-emerald-300/15 border-t-emerald-300/70 border-r-gold/40 will-change-transform"
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              {/* Subtle counter-rotating inner arc */}
              <motion.div
                className="absolute inset-2.5 rounded-full border border-transparent border-b-emerald-200/35 border-l-emerald-300/20 will-change-transform"
                animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              />
              {/* Soft gradient sanctuary glow (no expensive CSS blur filter) */}
              <div
                aria-hidden="true"
                className="absolute inset-3 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(87,163,118,0.22) 0%, rgba(87,163,118,0.06) 52%, transparent 74%)",
                }}
              />

              <svg viewBox="0 0 100 100" className="relative h-full w-full" aria-hidden="true">
                <defs>
                  <linearGradient id="edenFlowerOuter" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#fdf2e9" />
                    <stop offset="60%" stopColor="#f2c6c2" />
                    <stop offset="100%" stopColor="#d98996" />
                  </linearGradient>
                  <linearGradient id="edenFlowerInner" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#fff9f5" />
                    <stop offset="100%" stopColor="#eab0b8" />
                  </linearGradient>
                  <radialGradient id="edenFlowerCore" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#fff3b0" />
                    <stop offset="65%" stopColor="#e2b857" />
                    <stop offset="100%" stopColor="#b88428" />
                  </radialGradient>
                </defs>

                {/* Progress stroke ring rotated so sweep starts cleanly from the crown */}
                <motion.circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="rgba(110, 203, 152, 0.65)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  style={{ transformBox: "view-box", transformOrigin: "50px 50px", rotate: -90 }}
                  initial={{ strokeDashoffset: CIRCUMFERENCE }}
                  animate={{
                    strokeDashoffset: animStarted ? 0 : CIRCUMFERENCE,
                  }}
                  transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Slender stem & twin botanical leaves */}
                <motion.g
                  style={{ transformBox: "view-box", transformOrigin: "50px 76px" }}
                  initial={{ opacity: 0, y: 6, scale: 0.92 }}
                  animate={animStarted ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 6, scale: 0.92 }}
                  transition={{ duration: 0.42, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  <path
                    d="M50 61 C50 69 50 75 50 83"
                    stroke="#4fa377"
                    strokeWidth="2.4"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path d="M50 74 C42 73 37 68 35 63 C41 64 47 68 50 74 Z" fill="#57a376" />
                  <path d="M50 74 C58 73 63 68 65 63 C59 64 53 68 50 74 Z" fill="#8fb89b" />
                </motion.g>

                {/* Outer blossom petals unfolding */}
                <motion.g
                  style={{ transformBox: "view-box", transformOrigin: "50px 46px" }}
                  initial={{ scale: 0.25, opacity: 0, rotate: -22 }}
                  animate={
                    animStarted
                      ? { scale: 1, opacity: 1, rotate: 0 }
                      : { scale: 0.25, opacity: 0, rotate: -22 }
                  }
                  transition={{ duration: 0.58, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                    <path
                      key={`outer-${deg}`}
                      d="M50 46 C44 37 44 26 50 22 C56 26 56 37 50 46 Z"
                      fill="url(#edenFlowerOuter)"
                      fillOpacity="0.93"
                      stroke="rgba(255,255,255,0.3)"
                      strokeWidth="0.4"
                      transform={`rotate(${deg} 50 46)`}
                    />
                  ))}
                </motion.g>

                {/* Inner petals & golden stamen blooming right after */}
                <motion.g
                  style={{ transformBox: "view-box", transformOrigin: "50px 46px" }}
                  initial={{ scale: 0.2, opacity: 0, rotate: 18 }}
                  animate={
                    animStarted
                      ? { scale: 1, opacity: 1, rotate: 0 }
                      : { scale: 0.2, opacity: 0, rotate: 18 }
                  }
                  transition={{ duration: 0.52, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((deg) => (
                    <path
                      key={`inner-${deg}`}
                      d="M50 46 C45.5 39 46 31 50 27.5 C54 31 54.5 39 50 46 Z"
                      fill="url(#edenFlowerInner)"
                      fillOpacity="0.97"
                      transform={`rotate(${deg} 50 46)`}
                    />
                  ))}
                  <circle cx="50" cy="46" r="5.2" fill="url(#edenFlowerCore)" />
                  <circle cx="50" cy="46" r="2.2" fill="#fffbe6" fillOpacity="0.9" />
                </motion.g>
              </svg>
            </div>

            <div className="flex flex-col items-center gap-3">
              <motion.div
                className="pl-[0.42em] font-display text-3xl tracking-[0.42em] text-forest-100"
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={
                  animStarted
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 8, scale: 0.96 }
                }
                transition={{ delay: 0.18, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                EDEN
              </motion.div>
              <motion.div
                className="h-px w-28 origin-center bg-gradient-to-r from-transparent via-gold/70 to-transparent"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={animStarted ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                transition={{ delay: 0.28, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

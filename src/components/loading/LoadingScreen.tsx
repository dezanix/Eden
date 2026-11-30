import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setDone(true), 2800);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex items-center justify-center"
          style={{ background: "radial-gradient(120% 90% at 50% 8%, #0d241a 0%, #061410 55%, #030b08 100%)" }}
          exit={{ opacity: 0, scale: 1.02, filter: "blur(8px)", transition: { duration: 0.9, ease: "easeInOut" } }}
        >
          <div className="flex flex-col items-center gap-8">
            <div className="relative h-40 w-40">
              <motion.div
                className="absolute inset-0 rounded-full border border-emerald-300/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
              />
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <motion.circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="rgba(87,163,118,0.5)"
                  strokeWidth="1.5"
                  strokeDasharray={289.03}
                  initial={{ strokeDashoffset: 289.03 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 2.2, ease: "easeInOut" }}
                />
                <motion.g initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                  <circle cx="50" cy="60" r="9" fill="#d7e8d5" />
                  <motion.path
                    d="M50 69 C50 75 50 79 50 85"
                    stroke="#3e8b65"
                    strokeWidth="3.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <motion.ellipse cx="50" cy="74" rx="7" ry="2.6" fill="#57a376" transform="rotate(-32 50 74)" />
                  <motion.ellipse cx="50" cy="74" rx="7" ry="2.6" fill="#8fb89b" transform="rotate(32 50 74)" />
                </motion.g>
              </svg>
            </div>
            <motion.div
              className="eyebrow text-emerald-200/80"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.9 }}
            >
              Grow your own little universe
            </motion.div>
            <motion.div
              className="font-display text-3xl tracking-[0.5em] text-forest-100"
              initial={{ opacity: 0, letterSpacing: "1.5em" }}
              animate={{ opacity: 1, letterSpacing: "0.5em" }}
              transition={{ delay: 1.2, duration: 1.4, ease: "easeOut" }}
            >
              EDEN
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

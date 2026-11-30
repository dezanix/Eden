import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Leaf, RefreshCw } from "lucide-react";

export default function ReloadOverlay() {
  const [active, setActive] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const startReload = () => {
    setActive(true);
    timerRef.current = window.setTimeout(() => {
      window.location.hash = "";
      window.location.reload();
    }, 2200);
  };

  return (
    <>
      <button
        type="button"
        onClick={startReload}
        aria-label="Reload garden"
        className="fixed bottom-6 right-6 z-[9000] flex h-12 w-12 items-center justify-center rounded-full border border-emerald-300/40 bg-forest-900/70 text-emerald-200 backdrop-blur-xl transition hover:scale-105"
      >
        <RefreshCw className="h-5 w-5" />
      </button>
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[10000] flex items-center justify-center"
            style={{ background: "radial-gradient(120% 90% at 50% 8%, #0d241a 0%, #061410 55%, #030b08 100%)" }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          >
            <div className="relative flex h-32 w-32 flex-col items-center justify-center gap-4">
              <motion.div
                className="absolute inset-0 rounded-full border border-emerald-300/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
              >
                <Leaf className="h-12 w-12 text-emerald-200" />
              </motion.div>
              <div className="h-1 w-24 overflow-hidden rounded-full bg-emerald-900">
                <motion.div
                  className="h-full w-full origin-left rounded-full bg-emerald-300"
                  animate={{ scaleX: [0, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

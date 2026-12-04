import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Info, Sparkles, X } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";

export default function ToastBanner() {
  const toast = useAppStore((s) => s.toast);
  const clearToast = useAppStore((s) => s.clearToast);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => clearToast(), 3800);
    return () => window.clearTimeout(timer);
  }, [toast, clearToast]);

  const Icon =
    toast?.tone === "error"
      ? AlertCircle
      : toast?.tone === "success"
        ? CheckCircle2
        : toast?.tone === "warn"
          ? Sparkles
          : Info;

  return (
    <AnimatePresence>
      {toast ? (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: -16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.96 }}
          className="fixed top-20 right-4 z-[9650] max-w-sm md:top-24 md:right-8"
        >
          <div
            className={`glass-dark flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm shadow-lg ${
              toast.tone === "error"
                ? "border-red-400/40 text-red-100"
                : toast.tone === "warn"
                  ? "border-gold/40 text-gold"
                  : toast.tone === "success"
                    ? "border-emerald-300/45 text-emerald-50"
                    : "border-white/15 text-forest-100"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="flex-1 text-xs leading-relaxed">{toast.message}</span>
            <button
              type="button"
              onClick={clearToast}
              aria-label="Dismiss notification"
              className="rounded-full p-1 opacity-70 hover:bg-white/10 hover:opacity-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

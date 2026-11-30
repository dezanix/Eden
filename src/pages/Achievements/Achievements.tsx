import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Droplet, Flower2, Gem, LayoutGrid, Sprout } from "lucide-react";
import { ACHIEVEMENTS, type AchievementContext } from "../../data/achievements";
import { PLANTS } from "../../data/plants";
import { useAppStore } from "../../store/useAppStore";

const ICONS: Record<string, typeof Sprout> = {
  sprout: Sprout,
  droplet: Droplet,
  compass: Compass,
  layout: LayoutGrid,
  flower: Flower2,
  gem: Gem,
};

export default function Achievements() {
  const unlocked = useAppStore((s) => s.unlocked);
  const plants = useAppStore((s) => s.plants);
  const plantedIds = useAppStore((s) => s.plantedIds);
  const stats = useAppStore((s) => s.stats);
  const unlock = useAppStore((s) => s.unlock);
  const [justUnlocked, setJustUnlocked] = useState<string | null>(null);

  const ctx: AchievementContext = useMemo(
    () => ({
      placedCount: stats.placed,
      plantedCount: stats.planted,
      bloomedCount: stats.bloomed,
      wateredCount: stats.watered,
      rarePlanted: plantedIds.some((id) => PLANTS.find((p) => p.id === id)?.rarity === "rare"),
    }),
    [stats, plantedIds],
  );

  useEffect(() => {
    for (const a of ACHIEVEMENTS) {
      if (!unlocked.includes(a.id) && a.check(ctx)) {
        unlock(a.id);
        setJustUnlocked(a.id);
      }
    }
  }, [ctx, unlocked, unlock]);

  const active = justUnlocked ? ACHIEVEMENTS.find((a) => a.id === justUnlocked) : null;

  return (
    <div className="relative min-h-screen bg-forest-950 px-6 pb-32 pt-32">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center">
          <div className="eyebrow text-emerald-200/70">The Hall</div>
          <h1 className="mt-3 font-display text-5xl text-forest-50 md:text-6xl">Achievements</h1>
          <p className="mt-4 font-serif text-xl text-forest-100/70">{unlocked.length} of {ACHIEVEMENTS.length} unlocked.</p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a, i) => {
            const isUnlocked = unlocked.includes(a.id);
            const Icon = ICONS[a.icon] ?? Sprout;
            const progress = a.check(ctx) ? 100 : Math.min(96, Math.round(((ctx.placedCount + ctx.wateredCount + ctx.bloomedCount) / 8) * 100));
            return (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.3) }}
                className="glass rounded-3xl p-6"
              >
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${isUnlocked ? "bg-emerald-700/50 text-emerald-100" : "bg-white/5 text-forest-100/40"}`}>
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-4 font-display text-2xl text-forest-50">{a.title}</h3>
                <p className="mt-2 font-serif text-sm text-forest-100/70">{a.description}</p>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className={`h-full rounded-full ${isUnlocked ? "bg-emerald-400" : "bg-white/10"}`} style={{ width: `${progress}%` }} />
                </div>
                <p className="mt-2 text-xs text-forest-100/50">{isUnlocked ? "Unlocked" : `${progress}%`}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div className="fixed inset-0 z-[9600] flex items-center justify-center bg-black/60 px-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setJustUnlocked(null)}>
            <motion.div className="glass-dark w-full max-w-md rounded-[2rem] p-10 text-center" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} onClick={(e) => e.stopPropagation()}>
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-700/60">
                {(() => { const Icon = ICONS[active.icon] ?? Sprout; return <Icon className="h-10 w-10 text-emerald-50" />; })()}
              </div>
              <h2 className="mt-6 font-display text-3xl text-forest-50">Achievement Unlocked</h2>
              <p className="mt-2 font-serif text-xl text-forest-100/80">{active.title}</p>
              <p className="mt-2 font-serif text-sm text-forest-100/60">{active.description}</p>
              <button type="button" onClick={() => setJustUnlocked(null)} className="mt-8 rounded-full border border-white/10 px-8 py-3 text-sm text-forest-100 transition hover:bg-white/5">Continue</button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

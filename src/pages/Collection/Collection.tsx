import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Droplets, Heart, Lock, Search, Sprout, Sun, X } from "lucide-react";
import { PLANTS, PLANT_CATEGORIES, PLANT_SORTS } from "../../data/plants";
import { useAppStore } from "../../store/useAppStore";
import type { PlantDef, Rarity } from "../../data/plants";

const RARITY_LABEL: Record<Rarity, string> = { common: "Common", rare: "Rare", legendary: "Legendary" };

function PlantArt({ def }: { def: PlantDef }) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full">
      <path d="M60 96 C60 84 60 74 60 60" stroke={def.stem} strokeWidth="3" fill="none" strokeLinecap="round" />
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2;
        const cx = 60 + Math.cos(a) * 16;
        const cy = 48 + Math.sin(a) * 16;
        return <ellipse key={i} cx={cx} cy={cy} rx="9" ry="5" fill={def.petal} transform={`rotate(${i * 60} ${cx} ${cy})`} />;
      })}
      <circle cx="60" cy="48" r="8" fill="#c7b77a" />
      <path d="M60 96 C60 84 60 74 60 60" stroke={def.leaf} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
      <path d="M60 88 C52 80 46 70 40 60" stroke={def.leaf} strokeWidth="2" fill="none" opacity="0.5" />
      <path d="M60 88 C68 80 74 70 80 60" stroke={def.leaf} strokeWidth="2" fill="none" opacity="0.5" />
    </svg>
  );
}

export default function Collection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [sort, setSort] = useState<string>("growth");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [selected, setSelected] = useState<PlantDef | null>(null);

  const favorites = useAppStore((s) => s.favorites);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const waterPlant = useAppStore((s) => s.waterPlant);
  const plantSeed = useAppStore((s) => s.plantSeed);

  const filtered = useMemo(() => {
    let list = PLANTS.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (favoritesOnly && !favorites.includes(p.id)) return false;
      if (query && !`${p.name} ${p.description}`.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
    list = [...list].sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "rarity") return (RANK[b.rarity] ?? 0) - (RANK[a.rarity] ?? 0);
      return a.growthDurationMs - b.growthDurationMs;
    });
    return list;
  }, [query, category, sort, favoritesOnly, favorites]);

  const RANK: Record<Rarity, number> = { common: 0, rare: 1, legendary: 2 };

  const toggleFav = (id: string) => {
    toggleFavorite(id);
  };

  return (
    <div className="relative min-h-screen bg-forest-950 px-6 pb-32 pt-32">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="eyebrow text-emerald-200/70">The Collection</div>
          <h1 className="mt-3 font-display text-5xl text-forest-50 md:text-6xl">Botanical Library</h1>
          <p className="mt-4 max-w-2xl font-serif text-xl text-forest-100/70">Every seed you meet is a story waiting to be told.</p>
        </motion.div>

        <div className="glass-dark mt-10 flex flex-col gap-4 rounded-3xl p-4 md:flex-row md:items-center">
          <div className="flex flex-1 items-center gap-2 rounded-2xl border border-white/10 bg-black/20 px-4 py-2.5">
            <Search className="h-4 w-4 text-forest-100/60" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the garden…" className="w-full bg-transparent text-sm text-forest-100 placeholder:text-forest-100/40 focus:outline-none" />
          </div>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2.5 text-sm text-forest-100">
            {PLANT_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2.5 text-sm text-forest-100">
            {PLANT_SORTS.map((s) => (
              <option key={s} value={s}>{s === "growth" ? "Growth" : s === "name" ? "Name" : "Rarity"}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setFavoritesOnly((v) => !v)}
            className={`flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-sm transition ${favoritesOnly ? "border-gold/50 bg-gold/10 text-gold" : "border-white/10 text-forest-100 hover:bg-white/5"}`}
          >
            <Heart className={`h-4 w-4 ${favoritesOnly ? "fill-current" : ""}`} /> Favorites
          </button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <motion.button
              key={p.id}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.3) }}
              onClick={() => setSelected(p)}
              className="glass rounded-3xl p-5 text-left transition hover:border-emerald-300/40"
            >
              <div className="relative h-40 overflow-hidden rounded-2xl bg-gradient-to-b from-forest-800 to-forest-950">
                <PlantArt def={p} />
                <span className={`absolute top-3 right-3 rounded-full px-2.5 py-1 text-[10px] tracking-[0.15em] uppercase ${p.rarity === "legendary" ? "bg-gold/20 text-gold" : p.rarity === "rare" ? "bg-emerald-700/40 text-emerald-100" : "bg-black/40 text-forest-100"}`}>
                  {RARITY_LABEL[p.rarity]}
                </span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-2">
                <h3 className="font-display text-2xl text-forest-50">{p.name}</h3>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(p.id);
                  }}
                  aria-label="Toggle favorite"
                  className="text-forest-100/70 hover:text-gold"
                >
                  <Heart className={`h-5 w-5 ${favorites.includes(p.id) ? "fill-gold text-gold" : ""}`} />
                </button>
              </div>
              <p className="mt-2 font-serif text-sm text-forest-100/70">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs text-forest-100/70">
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {Math.round(p.growthDurationMs / 86_400_000)} days</span>
                <span className="flex items-center gap-1"><Droplets className="h-3.5 w-3.5" /> {p.waterRequirement}</span>
                <span className="flex items-center gap-1"><Sun className="h-3.5 w-3.5" /> {p.sunlight}</span>
              </div>
            </motion.div>
          ))}
          {filtered.length === 0 ? (
            <p className="font-serif text-xl text-forest-100/60">No plants match this quiet corner of the library.</p>
          ) : null}
        </div>
      </div>

      <AnimatePresence>
        {selected ? (
          <motion.div
            className="fixed inset-0 z-[9500] flex items-center justify-center bg-black/60 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="glass-dark w-full max-w-2xl rounded-[2rem] p-8"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" onClick={() => setSelected(null)} aria-label="Close plant details" className="absolute right-5 top-5 rounded-full border border-white/10 p-2 text-forest-100/70 hover:bg-white/5">
                <X className="h-4 w-4" />
              </button>
              <div className="grid gap-8 md:grid-cols-2">
                <div className="flex h-64 items-center justify-center rounded-3xl bg-gradient-to-b from-forest-800 to-forest-950">
                  <PlantArt def={selected} />
                </div>
                <div>
                  <span className={`rounded-full px-3 py-1 text-[10px] tracking-[0.2em] uppercase ${selected.rarity === "legendary" ? "bg-gold/20 text-gold" : selected.rarity === "rare" ? "bg-emerald-700/40 text-emerald-100" : "bg-black/40 text-forest-100"}`}>
                    {RARITY_LABEL[selected.rarity]}
                  </span>
                  <h2 className="mt-3 font-display text-4xl text-forest-50">{selected.name}</h2>
                  <p className="mt-3 font-serif text-lg text-forest-100/80">{selected.description}</p>
                  <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-forest-100/80">
                    <div className="rounded-2xl border border-white/10 p-3">
                      <p className="eyebrow text-[10px] text-forest-100/50">Growth</p>
                      <p className="mt-1 font-display text-lg text-forest-50">{Math.round(selected.growthDurationMs / 86_400_000)} days</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 p-3">
                      <p className="eyebrow text-[10px] text-forest-100/50">Water</p>
                      <p className="mt-1 font-display text-lg text-forest-50 capitalize">{selected.waterRequirement}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 p-3">
                      <p className="eyebrow text-[10px] text-forest-100/50">Sunlight</p>
                      <p className="mt-1 font-display text-lg text-forest-50 capitalize">{selected.sunlight}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 p-3">
                      <p className="eyebrow text-[10px] text-forest-100/50">Category</p>
                      <p className="mt-1 font-display text-lg text-forest-50">{selected.category}</p>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {selected.unlock ? (
                      <>
                        <button type="button" onClick={() => waterPlant(selected.id)} className="glass-floating inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm text-forest-50 transition hover:scale-105">
                          <Droplets className="h-4 w-4" /> Water Now
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            plantSeed(selected.id, selected.growthDurationMs);
                          }}
                          className="glass-floating inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm text-forest-50 transition hover:scale-105"
                        >
                          <Sprout className="h-4 w-4" /> Plant Seed
                        </button>
                      </>
                    ) : (
                      <span className="flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-6 py-3 text-sm text-gold">
                        <Lock className="h-4 w-4" /> Rare specimen — keep exploring
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Flower2, Leaf, Sprout } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";

export default function Profile() {
  const user = useAppStore((s) => s.user);
  const setGardenName = useAppStore((s) => s.setGardenName);
  const stats = useAppStore((s) => s.stats);
  const unlocked = useAppStore((s) => s.unlocked);
  const plants = useAppStore((s) => s.plants);
  const [draft, setDraft] = useState(user.gardenName);

  const blooms = stats.bloomed;
  const level = 1 + Math.floor(stats.planted / 3);

  const avatarGradient = "linear-gradient(135deg, #176b4d, #3e8b65 55%, #57a376)";

  return (
    <div className="relative min-h-screen bg-forest-950 px-6 pb-32 pt-32">
      <div className="mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="glass rounded-[2rem] p-10 text-center">
          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full" style={{ background: avatarGradient }}>
            <Leaf className="h-12 w-12 text-forest-950" />
          </div>
          <h1 className="mt-6 font-display text-5xl text-forest-50">{user.gardenName}</h1>
          <p className="mt-2 font-serif text-lg text-forest-100/70">by {user.name}</p>
          <p className="mt-3 text-xs tracking-[0.3em] text-forest-100/50 uppercase">Garden since {new Date(user.joinedAt).toLocaleDateString()}</p>

          <div className="mt-8 flex flex-wrap items-end justify-center gap-4">
            <div>
              <p className="font-display text-5xl text-forest-50">{level}</p>
              <p className="text-[10px] tracking-[0.25em] text-forest-100/60 uppercase">Garden level</p>
            </div>
            <div>
              <p className="font-display text-5xl text-forest-50">{stats.planted}</p>
              <p className="text-[10px] tracking-[0.25em] text-forest-100/60 uppercase">Seeds planted</p>
            </div>
            <div>
              <p className="font-display text-5xl text-forest-50">{blooms}</p>
              <p className="text-[10px] tracking-[0.25em] text-forest-100/60 uppercase">Blooms</p>
            </div>
          </div>

          <div className="mt-8">
            <label className="block text-[10px] tracking-[0.25em] text-forest-100/60 uppercase">Garden name</label>
            <div className="mt-2 flex justify-center gap-2">
              <input value={draft} onChange={(e) => setDraft(e.target.value)} className="glass-light w-full max-w-sm rounded-2xl px-4 py-2.5 text-center font-display text-xl text-moss-900" />
              <button type="button" onClick={() => setGardenName(draft || user.gardenName)} className="rounded-2xl bg-emerald-700 px-5 py-2.5 text-sm text-white transition hover:bg-emerald-600">
                Save
              </button>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="glass rounded-3xl p-6 text-center">
            <Sprout className="mx-auto h-7 w-7 text-emerald-300" />
            <p className="mt-3 font-display text-3xl text-forest-50">{stats.planted}</p>
            <p className="mt-1 text-[10px] tracking-[0.2em] text-forest-100/60 uppercase">Plants</p>
          </div>
          <div className="glass rounded-3xl p-6 text-center">
            <Flower2 className="mx-auto h-7 w-7 text-gold" />
            <p className="mt-3 font-display text-3xl text-forest-50">{blooms}</p>
            <p className="mt-1 text-[10px] tracking-[0.2em] text-forest-100/60 uppercase">Blooms</p>
          </div>
          <div className="glass rounded-3xl p-6 text-center">
            <Award className="mx-auto h-7 w-7 text-emerald-300" />
            <p className="mt-3 font-display text-3xl text-forest-50">{unlocked.length}</p>
            <p className="mt-1 text-[10px] tracking-[0.2em] text-forest-100/60 uppercase">Achievements</p>
          </div>
        </div>

        <div className="mt-8 glass rounded-3xl p-6">
          <p className="eyebrow text-emerald-200/70">Active specimens</p>
          {Object.keys(plants).length === 0 ? (
            <p className="mt-3 font-serif text-lg text-forest-100/70">No specimens yet — visit the Collection to plant your first seed.</p>
          ) : (
            <div className="mt-4 flex flex-wrap gap-3">
              {Object.keys(plants).map((id) => {
                const p = plants[id];
                const stageName = p.bloomed || p.progress >= 0.8 ? "Blooming" : p.progress >= 0.55 ? "Mature" : p.progress >= 0.35 ? "Young" : p.progress >= 0.15 ? "Sprout" : "Seed";
                return (
                  <span key={id} className="rounded-full border border-white/10 px-4 py-2 text-sm text-forest-100">
                    {id} · {stageName}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

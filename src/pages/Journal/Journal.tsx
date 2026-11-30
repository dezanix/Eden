import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Feather, Flower2 } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";

export default function Journal() {
  const entries = useAppStore((s) => s.entries);
  const addEntry = useAppStore((s) => s.addEntry);
  const user = useAppStore((s) => s.user);
  const stats = useAppStore((s) => s.stats);
  const [note, setNote] = useState("");
  const [milestone, setMilestone] = useState("");

  const daysSince = Math.max(1, Math.floor((Date.now() - user.joinedAt) / 86_400_000));

  const submit = () => {
    if (!note.trim()) return;
    addEntry({ date: new Date().toISOString(), note: note.trim(), milestone: milestone.trim() });
    setNote("");
    setMilestone("");
  };

  return (
    <div className="relative min-h-screen bg-forest-950 px-6 pb-32 pt-32">
      <div className="mx-auto max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center">
          <div className="eyebrow text-emerald-200/70">The Journal</div>
          <h1 className="mt-3 font-display text-5xl text-forest-50 md:text-6xl">Garden Journal</h1>
          <p className="mt-4 font-serif text-xl text-forest-100/70">Notes from the soil.</p>
        </motion.div>

        <div className="glass-dark mt-12 grid grid-cols-3 gap-4 rounded-3xl p-6">
          {[
            { label: "Days growing", value: String(daysSince) },
            { label: "Seeds planted", value: String(stats.planted) },
            { label: "Blooms collected", value: String(stats.bloomed) },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-4xl text-forest-50">{s.value}</p>
              <p className="mt-1 text-[10px] tracking-[0.25em] text-forest-100/60 uppercase">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="glass-dark mt-8 rounded-3xl p-6">
          <div className="flex items-center gap-2 text-forest-100">
            <Feather className="h-5 w-5 text-emerald-300" />
            <h2 className="font-display text-2xl text-forest-50">Write a note</h2>
          </div>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What did the garden whisper today?"
            className="glass-light mt-4 min-h-28 w-full rounded-2xl p-4 font-serif text-lg text-moss-900 placeholder:text-moss-500"
          />
          <div className="mt-3 flex gap-3">
            <input value={milestone} onChange={(e) => setMilestone(e.target.value)} placeholder="Milestone (optional)" className="flex-1 rounded-2xl border border-moss-200 bg-white/70 px-4 py-2.5 text-sm text-moss-900" />
            <button type="button" onClick={submit} disabled={!note.trim()} className="rounded-2xl bg-emerald-700 px-6 py-2.5 text-sm text-white transition disabled:opacity-40">
              Add entry
            </button>
          </div>
        </div>

        <div className="mt-10 space-y-4">
          <AnimatePresence>
            {entries.map((e, i) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: Math.min(i * 0.04, 0.3) }}
                className="glass rounded-3xl p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="eyebrow text-emerald-200/70">{new Date(e.date).toLocaleDateString()}</p>
                  {e.milestone ? <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] tracking-[0.2em] text-gold uppercase">{e.milestone}</span> : null}
                </div>
                <p className="mt-3 font-serif text-xl text-forest-50">{e.note}</p>
              </motion.div>
            ))}
          </AnimatePresence>
          {entries.length === 0 ? (
            <div className="glass rounded-3xl p-10 text-center">
              <BookOpen className="mx-auto h-8 w-8 text-emerald-300/70" />
              <p className="mt-4 font-serif text-xl text-forest-100/70">The first page is always the hardest to write.</p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

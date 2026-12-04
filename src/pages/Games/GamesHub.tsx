import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  Gamepad2,
  Lock,
  Play,
  Shield,
  Sparkles,
  Sun,
  Trophy,
  Zap,
} from "lucide-react";
import Glass from "../../components/glass/Glass";
import { loadLocalPvzSave } from "../../games/pvz/storage";
import {
  PLANT_CARDS,
  PVZ_ACHIEVEMENTS,
  PVZ_LEVELS,
  createDefaultPvzSave,
  type PvzSaveData,
} from "../../games/pvz/types";

export default function GamesHub() {
  const [save, setSave] = useState<PvzSaveData>(() => createDefaultPvzSave());

  useEffect(() => {
    let active = true;
    void loadLocalPvzSave().then((loaded) => {
      if (active) setSave(loaded);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-forest-950 px-5 pb-32 pt-28 md:px-8 md:pt-32">
      <div className="relative mx-auto max-w-6xl space-y-14">
        {/* Hero Showcase */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Glass variant="emerald" className="overflow-hidden rounded-[2rem] p-7 md:p-11">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="eyebrow text-emerald-200/85">EDEN Botanical Arcade</p>
                <h1 className="mt-3 font-display text-4xl leading-[1.04] tracking-tight text-forest-50 sm:text-5xl md:text-6xl">
                  Plants vs. Zombies
                </h1>
                <p className="mt-4 max-w-xl font-serif text-xl leading-relaxed text-forest-100/80">
                  Command 11 botanical defenders—from +100 Sunflowers and Twin Sunflowers to Fire Peas, Jalapenos, and Melon-pults—against Sprinter, Screen-Door, and Overlord Boss Zombies, plus free Endless Survival.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    to="/games/plants-vs-zombies"
                    className="glass-floating group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-emerald-300/45 bg-emerald-700/80 px-7 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase text-white transition hover:bg-emerald-600"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    Play Now
                  </Link>
                  <Link
                    to="/collection"
                    className="glass inline-flex items-center gap-2 whitespace-nowrap rounded-full px-6 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-forest-100 transition hover:border-emerald-300/40"
                  >
                    Explore Real Flora
                  </Link>
                </div>

                <p className="mt-5 max-w-xl text-xs leading-relaxed text-forest-200/65">
                  Runs a 100% original browser-native HTML5 Canvas & Web Audio engine implementing classic lane-defense gameplay cleanly without copyrighted EA/PopCap sprites or audio files.
                </p>
              </div>

              {/* Live Player Progress Summary */}
              <div className="lg:col-span-5">
                <div className="glass-dark rounded-3xl p-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="eyebrow text-[10px] text-emerald-200/80">Your Campaign Record</span>
                    <Gamepad2 className="h-4 w-4 text-emerald-300" />
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
                      <p className="text-[11px] uppercase tracking-wider text-forest-200/60">High Score</p>
                      <p className="mt-1 font-display text-2xl text-gold tabular-nums">
                        {save.highScore.toLocaleString()}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
                      <p className="text-[11px] uppercase tracking-wider text-forest-200/60">Stages Cleared</p>
                      <p className="mt-1 font-display text-2xl text-forest-50 tabular-nums">
                        {save.levelsCompleted.length} / {PVZ_LEVELS.length}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
                      <p className="text-[11px] uppercase tracking-wider text-forest-200/60">Zombies Defeated</p>
                      <p className="mt-1 font-display text-2xl text-emerald-200 tabular-nums">
                        {save.totalZombiesDefeated.toLocaleString()}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
                      <p className="text-[11px] uppercase tracking-wider text-forest-200/60">Sun Harvested</p>
                      <p className="mt-1 font-display text-2xl text-amber-200 tabular-nums">
                        {save.totalSunCollected.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Glass>
        </motion.section>

        {/* Campaign Stages */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-emerald-200/75">Adventure & Survival</p>
              <h2 className="mt-2 font-display text-3xl text-forest-50">Lawn Defense Stages</h2>
            </div>
            <Link
              to="/games/plants-vs-zombies"
              className="text-xs font-medium tracking-wider uppercase text-emerald-200 underline-offset-4 hover:underline"
            >
              Open Full Game Arena →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PVZ_LEVELS.map((lvl) => {
              const unlocked = Boolean(lvl.freePlay) || lvl.id <= save.highestUnlockedLevel;
              const completed = save.levelsCompleted.includes(lvl.id);
              return (
                <Link
                  key={lvl.id}
                  to={unlocked ? `/games/plants-vs-zombies?stage=${lvl.id}` : "/games/plants-vs-zombies"}
                  className={`glass group flex flex-col justify-between rounded-3xl p-5 transition ${
                    lvl.freePlay
                      ? "border-gold/35 hover:-translate-y-0.5 hover:border-gold/60"
                      : unlocked
                        ? "hover:-translate-y-0.5 hover:border-emerald-300/45"
                        : "opacity-65"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono text-xs tracking-widest uppercase ${lvl.freePlay ? "text-gold" : "text-emerald-200/80"}`}>
                        {lvl.endless ? "Endless Mode · Free" : `Stage 0${lvl.id}`}
                      </span>
                      {completed ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                      ) : unlocked ? (
                        <Sparkles className="h-4 w-4 text-gold" />
                      ) : (
                        <Lock className="h-4 w-4 text-forest-200/50" />
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-2xl text-forest-50 group-hover:text-emerald-200">
                      {lvl.name}
                    </h3>
                    <p className="mt-1.5 font-serif text-base text-forest-100/75">{lvl.subtitle}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-forest-200/70">
                    <span>Starting Sun: {lvl.startingSun}</span>
                    <span>
                      {lvl.freePlay
                        ? "Play Free"
                        : unlocked
                          ? completed
                            ? "Replay Stage"
                            : "Play Stage"
                          : "Locked"}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Botanical Defender Roster */}
        <section>
          <p className="eyebrow text-emerald-200/75">Tactical Flora</p>
          <h2 className="mt-2 font-display text-3xl text-forest-50">Playable Botanical Arsenal</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLANT_CARDS.map((card) => {
              const unlocked = card.unlockLevel <= save.highestUnlockedLevel;
              return (
                <div key={card.id} className="glass-dark rounded-3xl p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: card.accentColor }}
                    />
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-amber-200">
                      <Sun className="h-3.5 w-3.5" /> {card.cost}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl text-forest-50">{card.name}</h3>
                  <p className="mt-1.5 font-serif text-base text-forest-100/75">{card.summary}</p>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-forest-200/60">
                    <span>Recharge: {card.cooldownSec}s</span>
                    <span>{unlocked ? "Unlocked" : `Stage ${card.unlockLevel} · Free in Endless`}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Game Achievements */}
        <section>
          <div className="flex items-center gap-2.5">
            <Trophy className="h-5 w-5 text-gold" />
            <h2 className="font-display text-3xl text-forest-50">PvZ Mastery Milestones</h2>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PVZ_ACHIEVEMENTS.map((ach) => {
              const earned = save.achievements.includes(ach.id);
              return (
                <div
                  key={ach.id}
                  className={`rounded-3xl border p-5 transition ${
                    earned
                      ? "border-gold/45 bg-emerald-900/30"
                      : "border-white/10 bg-black/25 opacity-70"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Award className={`h-5 w-5 ${earned ? "text-gold" : "text-forest-200/40"}`} />
                    <span className="text-[10px] font-medium tracking-widest uppercase text-forest-200/70">
                      {earned ? "Earned" : "Locked"}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg text-forest-50">{ach.title}</h3>
                  <p className="mt-1 font-serif text-sm text-forest-100/75">{ach.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Persistence Transparency */}
        <section className="glass-dark rounded-3xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Shield className="mt-1 h-5 w-5 shrink-0 text-emerald-300" />
              <div>
                <h3 className="font-display text-xl text-forest-50">Guest Play & Optional Cloud Save</h3>
                <p className="mt-1 max-w-2xl font-serif text-base text-forest-100/75">
                  Play immediately with automatic local progress saved in your browser via IndexedDB. Sign in optionally inside the game arena whenever you want to back up or sync your campaign across devices.
                </p>
              </div>
            </div>
            <Link
              to="/games/plants-vs-zombies"
              className="glass-floating inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-forest-50"
            >
              <Zap className="h-3.5 w-3.5 text-gold" /> Launch Arena
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

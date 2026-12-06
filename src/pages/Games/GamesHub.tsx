import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Gamepad2,
  Play,
  Sparkles,
  Sun,
  Zap,
} from "lucide-react";
import Glass from "../../components/glass/Glass";
import { GentleBloom } from "../../components/motion/GentleBloom";
import {
  PLANT_CARDS,
  PVZ_LEVELS,
} from "../../games/pvz/types";

export default function GamesHub() {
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
                  Runs a 100% original browser-native HTML5 Canvas &amp; Web Audio engine—jump straight into any stage with zero login required.
                </p>
              </div>

              {/* Arena Highlights */}
              <div className="lg:col-span-5">
                <div className="glass-dark rounded-3xl p-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="eyebrow text-[10px] text-emerald-200/80">Botanical Arena</span>
                    <Gamepad2 className="h-4 w-4 text-emerald-300" />
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
                      <p className="text-[11px] uppercase tracking-wider text-forest-200/60">Stages</p>
                      <p className="mt-1 font-display text-2xl text-gold tabular-nums">
                        {PVZ_LEVELS.length} Open
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
                      <p className="text-[11px] uppercase tracking-wider text-forest-200/60">Defenders</p>
                      <p className="mt-1 font-display text-2xl text-forest-50 tabular-nums">
                        {PLANT_CARDS.length} Plants
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
                      <p className="text-[11px] uppercase tracking-wider text-forest-200/60">Battlefield</p>
                      <p className="mt-1 font-display text-2xl text-emerald-200 tabular-nums">
                        5 Lanes
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
                      <p className="text-[11px] uppercase tracking-wider text-forest-200/60">Play Mode</p>
                      <p className="mt-1 font-display text-2xl text-amber-200 tabular-nums">
                        Instant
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
              <p className="eyebrow text-emerald-200/75">Adventure &amp; Survival</p>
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
            {PVZ_LEVELS.map((lvl, idx) => (
              <GentleBloom key={lvl.id} delayMs={idx * 55}>
                <Link
                  to={`/games/plants-vs-zombies?stage=${lvl.id}`}
                  className={`glass group flex h-full flex-col justify-between rounded-3xl p-5 transition hover:-translate-y-0.5 ${
                    lvl.freePlay
                      ? "border-gold/35 hover:border-gold/60"
                      : "hover:border-emerald-300/45"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono text-xs tracking-widest uppercase ${lvl.freePlay ? "text-gold" : "text-emerald-200/80"}`}>
                        {lvl.endless ? "Endless Mode · Free" : `Stage 0${lvl.id}`}
                      </span>
                      <Sparkles className="h-4 w-4 text-gold" />
                    </div>
                    <h3 className="mt-2 font-display text-2xl text-forest-50 group-hover:text-emerald-200">
                      {lvl.name}
                    </h3>
                    <p className="mt-1.5 font-serif text-base text-forest-100/75">{lvl.subtitle}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-forest-200/70">
                    <span>Starting Sun: {lvl.startingSun}</span>
                    <span>{lvl.freePlay ? "Play Free" : "Play Stage"}</span>
                  </div>
                </Link>
              </GentleBloom>
            ))}
          </div>
        </section>

        {/* Botanical Defender Roster */}
        <section>
          <p className="eyebrow text-emerald-200/75">Tactical Flora</p>
          <h2 className="mt-2 font-display text-3xl text-forest-50">Playable Botanical Arsenal</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLANT_CARDS.map((card, idx) => (
              <GentleBloom key={card.id} delayMs={Math.min(idx * 45, 280)} className="glass-dark rounded-3xl p-5">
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
                  <span>Ready to Plant</span>
                </div>
              </GentleBloom>
            ))}
          </div>
        </section>

        {/* Instant Play Callout */}
        <GentleBloom as="section" className="glass-dark rounded-3xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-xl text-forest-50">Instant Browser Play</h3>
              <p className="mt-1 max-w-2xl font-serif text-base text-forest-100/75">
                Jump straight into any stage or Endless Survival with all 11 botanical defenders ready right away—no sign-in or setup needed.
              </p>
            </div>
            <Link
              to="/games/plants-vs-zombies"
              className="glass-floating inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-forest-50"
            >
              <Zap className="h-3.5 w-3.5 text-gold" /> Launch Arena
            </Link>
          </div>
        </GentleBloom>
      </div>
    </div>
  );
}

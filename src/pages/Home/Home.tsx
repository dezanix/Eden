import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Compass, Flower2, Sprout, TrendingUp } from "lucide-react";
import Glass from "../../components/glass/Glass";

function LeafMark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style}>
      <path d="M12 2c3.5 2.5 5 6.5 5 10a5 5 0 1 1-10 0c0-4 1.5-8 5-10z" />
      <path d="M12 8c2.5 2 3.5 5 3.5 8a3.5 3.5 0 1 1-7 0c0-3 1-6 3.5-8z" />
    </svg>
  );
}

function Hero() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Hero backdrop */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-forest-900 via-forest-800/70 to-forest-950" />
        <div className="absolute left-1/2 top-1/3 h-[44rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/25 blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-forest-950 to-transparent" />
        <svg className="absolute inset-x-0 bottom-0 h-40 w-full" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden>
          <path d="M0,96 C240,40 480,140 720,90 C960,40 1200,130 1440,70 L1440,160 L0,160 Z" fill="#102b20" />
          <path d="M0,120 C260,70 520,150 780,110 C1040,70 1260,140 1440,100 L1440,160 L0,160 Z" fill="#0a1f16" />
        </svg>
        <LeafMark className="animate-float absolute top-[18%] left-[10%] h-8 w-8 text-emerald-300/60" />
        <LeafMark className="animate-float absolute top-[26%] right-[12%] h-6 w-6 text-emerald-200/50" style={{ animationDelay: "2.4s" }} />
        <div className="animate-firefly absolute top-[12%] left-[38%] h-1.5 w-1.5 rounded-full bg-emerald-100" />
        <div className="animate-firefly absolute top-[22%] left-[62%] h-1.5 w-1.5 rounded-full bg-emerald-100" style={{ animationDelay: "3s" }} />
        <div className="animate-firefly absolute top-[8%] left-[48%] h-1 w-1 rounded-full bg-gold" style={{ animationDelay: "6s" }} />
      </div>

      {/* Hero copy */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 pt-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="eyebrow mb-8 text-emerald-200/80"
        >
          The Living Garden
        </motion.div>
        <h1 className="font-display text-6xl leading-[0.98] tracking-tight text-forest-50 md:text-8xl">
          <span className="block overflow-hidden">
            <motion.span
              className="block bg-gradient-to-r from-forest-100 via-forest-300 to-gold bg-clip-text text-transparent"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            >
              Grow Your Own
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="block font-serif italic text-gold"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
            >
              Little Universe.
            </motion.span>
          </span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-8 max-w-xl font-serif text-2xl text-forest-100/80"
        >
          A peaceful world where imagination takes root.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            to="/garden"
            className="group glass-floating relative inline-flex items-center gap-2 overflow-hidden rounded-full px-8 py-4 font-label text-xs tracking-[0.25em] text-forest-50 uppercase"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-emerald-700/60 to-emerald-500/60 opacity-0 transition group-hover:opacity-100" />
            <span className="relative flex items-center gap-2">
              Enter Your Garden <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
          <Link
            to="/collection"
            className="glass relative inline-flex items-center gap-2 rounded-full px-8 py-4 font-label text-xs tracking-[0.25em] text-forest-100 uppercase"
          >
            Explore the World
          </Link>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-forest-300/50 p-2">
          <motion.div
            className="h-2 w-2 rounded-full bg-emerald-300"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </div>
  );
}

function HomeSections() {
  const features = [
    { icon: Sprout, title: "Plant", text: "Place seeds, flowers, trees and stones into a living world." },
    { icon: TrendingUp, title: "Grow", text: "Water, watch time turn soil into wonder." },
    { icon: Flower2, title: "Bloom", text: "Collect the flowers your garden has earned." },
  ];
  return (
    <div className="relative z-10 -mt-24 space-y-24 bg-forest-950 px-6 pb-32">
      <section className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }} className="text-center">
          <div className="eyebrow mb-4 text-emerald-200/70">The Ritual</div>
          <h2 className="font-display text-4xl text-forest-50 md:text-5xl">Three gestures. One universe.</h2>
        </motion.div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.12 }}>
              <Glass variant="floating" className="rounded-3xl p-8">
                <f.icon className="h-7 w-7 text-emerald-300" />
                <h3 className="mt-5 font-display text-2xl text-forest-50">{f.title}</h3>
                <p className="mt-3 font-serif text-lg text-forest-100/70">{f.text}</p>
              </Glass>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl">
        <Glass variant="emerald" className="rounded-[2rem] px-10 py-16 text-center">
          <h2 className="font-display text-3xl text-forest-50 md:text-4xl">Your garden remembers.</h2>
          <p className="mx-auto mt-4 max-w-xl font-serif text-lg text-forest-100/70">
            Every seed you plant, every bloom you collect, lives in a personal journal that only you can read.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to="/journal" className="group glass-floating inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-label text-xs tracking-[0.25em] text-forest-50 uppercase">
              Open Journal <Compass className="h-4 w-4" />
            </Link>
            <Link to="/achievements" className="glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-label text-xs tracking-[0.25em] text-forest-100 uppercase">
              Achievements <Flower2 className="h-4 w-4" />
            </Link>
          </div>
        </Glass>
      </section>
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-forest-950">
      <Hero />
      <HomeSections />
    </div>
  );
}

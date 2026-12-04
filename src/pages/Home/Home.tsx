import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CloudFog,
  CloudRain,
  CloudSnow,
  Flower2,
  Gamepad2,
  Play,
  Sparkles,
  Sun,
  Volume2,
} from "lucide-react";
import Glass from "../../components/glass/Glass";
import HeroScrollBackdrop from "../../components/home/HeroScrollBackdrop";
import { useAppStore } from "../../store/useAppStore";
import type { GlobalWeatherMode } from "../../types";

function LeafMark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} aria-hidden="true">
      <path d="M12 2c3.5 2.5 5 6.5 5 10a5 5 0 1 1-10 0c0-4 1.5-8 5-10z" />
      <path d="M12 8c2.5 2 3.5 5 3.5 8a3.5 3.5 0 1 1-7 0c0-3 1-6 3.5-8z" />
    </svg>
  );
}

const WEATHER_PRESETS: {
  id: GlobalWeatherMode;
  label: string;
  caption: string;
  icon: typeof Sun;
}[] = [
  { id: "clear", label: "Clear", caption: "Crisp forest stillness", icon: Sparkles },
  { id: "rain", label: "Rain", caption: "Falling rain & shoreline ripples", icon: CloudRain },
  { id: "sunshine", label: "Sunshine", caption: "Slow golden sunbeams & pollen drift", icon: Sun },
  { id: "mist", label: "Mist", caption: "Rolling woodland fog & dewy veil", icon: CloudFog },
  { id: "snow", label: "Snow", caption: "Gentle snowfall & frosted drift", icon: CloudSnow },
];

function Hero() {
  const heroRunwayRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const [isTabletOrDesktop, setIsTabletOrDesktop] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 768px)").matches
      : false,
  );
  const [scrollRevealed, setScrollRevealed] = useState(false);
  const scrollRevealedRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: heroRunwayRef,
    offset: ["start start", "end end"],
  });
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsTabletOrDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Reveal Hero typography smoothly near the end of the portal opening (~64% scroll progress)
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!isTabletOrDesktop || shouldReduceMotion) return;
    setScrollRevealed((prev) => {
      const next = prev ? latest >= 0.52 : latest >= 0.64;
      scrollRevealedRef.current = next;
      return next;
    });
  });

  // Smoothly slow down wheel speed ONLY during the portal reveal before Hero text appears, then restore normal speed
  useEffect(() => {
    if (!isTabletOrDesktop || shouldReduceMotion) return;
    const el = heroRunwayRef.current;
    if (!el) return;

    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let rafId = 0;
    let lastTime = 0;
    let glideActive = false;

    const stopGlide = () => {
      glideActive = false;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTime = 0;
    };

    const tick = (now: number) => {
      if (!glideActive) {
        rafId = 0;
        return;
      }
      const dt = lastTime ? Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000)) : 1 / 60;
      lastTime = now;

      const runwayEnd = el.offsetTop + el.offsetHeight - window.innerHeight;
      const revealY = runwayEnd * 0.64;

      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.35) {
        currentY = targetY;
        window.scrollTo({ top: currentY, behavior: "instant" });
        stopGlide();
        return;
      }

      const ease = 1 - Math.exp(-dt * 14);
      currentY += diff * ease;
      window.scrollTo({ top: currentY, behavior: "instant" });

      if (currentY >= revealY) {
        scrollRevealedRef.current = true;
        setScrollRevealed(true);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.deltaY === 0) return;
      if (scrollRevealedRef.current) {
        stopGlide();
        return;
      }

      const runwayEnd = el.offsetTop + el.offsetHeight - window.innerHeight;
      if (runwayEnd <= 0) return;

      const y = window.scrollY;
      const revealY = runwayEnd * 0.64;
      const deltaPx =
        e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;

      const scrollingDownBeforeText = deltaPx > 0 && y < revealY;
      const scrollingUpBeforeText = deltaPx < 0 && y > 2 && y <= revealY;

      if (!scrollingDownBeforeText && !scrollingUpBeforeText) {
        stopGlide();
        return;
      }

      e.preventDefault();
      if (!glideActive) {
        currentY = y;
        targetY = y;
        glideActive = true;
      }

      const dampedDelta = deltaPx * 0.54;
      targetY = Math.max(0, Math.min(runwayEnd, targetY + dampedDelta));

      if (!rafId) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onExternalScroll = () => {
      // If user drags scrollbar or presses arrow/page keys directly, sync target without fighting it
      if (!glideActive) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const initialRunwayEnd = el.offsetTop + el.offsetHeight - window.innerHeight;
    if (initialRunwayEnd > 0 && window.scrollY / initialRunwayEnd >= 0.64) {
      scrollRevealedRef.current = true;
      setScrollRevealed(true);
    }

    el.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onExternalScroll, { passive: true });
    return () => {
      stopGlide();
      el.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onExternalScroll);
    };
  }, [isTabletOrDesktop, shouldReduceMotion]);

  // Mobile (< 768px) or reduced-motion users see the Hero copy immediately; Tablet/PC reveal at end of portal animation
  const showHeroText = !isTabletOrDesktop || Boolean(shouldReduceMotion) || scrollRevealed;

  return (
    <div ref={heroRunwayRef} className="eden-hero relative overflow-x-clip md:h-[360vh]">
      <div className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden md:sticky md:top-0 md:h-[100dvh]">
        {/* Mobile-only gradient & glowing botanical backdrop (< 768px) */}
        <div className="pointer-events-none absolute inset-0 md:hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-forest-900/90 via-forest-800/60 to-forest-950/95" />
          <div className="absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/25 blur-[110px]" />
          <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-forest-950 to-transparent" />
        </div>

        {/* Tablet & PC scroll-animated portal sequence (>= 768px) */}
        <HeroScrollBackdrop progress={scrollYProgress} textRevealed={showHeroText} />

        {/* Subtle shared foreground silhouettes & floating botanical ambience */}
        <div className="pointer-events-none absolute inset-0">
          <svg className="absolute inset-x-0 bottom-0 h-24 w-full sm:h-32 md:h-36" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden>
            <path d="M0,96 C240,40 480,140 720,90 C960,40 1200,130 1440,70 L1440,160 L0,160 Z" fill="#102b20" fillOpacity="0.82" />
            <path d="M0,120 C260,70 520,150 780,110 C1040,70 1260,140 1440,100 L1440,160 L0,160 Z" fill="#061410" />
          </svg>
          <LeafMark className="animate-float absolute top-[18%] left-[8%] hidden h-8 w-8 text-emerald-200/50 sm:block" />
          <LeafMark className="animate-float absolute top-[26%] right-[10%] hidden h-6 w-6 text-emerald-100/45 sm:block" style={{ animationDelay: "2.4s" }} />
          <div className="animate-firefly absolute top-[14%] left-[38%] h-1.5 w-1.5 rounded-full bg-emerald-100" />
          <div className="animate-firefly absolute top-[22%] left-[62%] h-1.5 w-1.5 rounded-full bg-emerald-100" style={{ animationDelay: "3s" }} />
          <div className="animate-firefly absolute top-[10%] left-[48%] h-1 w-1 rounded-full bg-gold" style={{ animationDelay: "6s" }} />
        </div>

        {/* Hero copy & flow-positioned scroll indicator */}
        <div className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-6xl flex-col justify-between px-5 pb-8 pt-24 text-center sm:px-6 sm:pb-10 sm:pt-28">
          <div
            aria-hidden={!showHeroText}
            className={`my-auto flex flex-col items-center py-4 sm:py-6 ${
              showHeroText ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            {/* Luminous botanical motion-graphics rule */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={
                showHeroText
                  ? { scaleX: 1, opacity: 1 }
                  : { scaleX: 0, opacity: 0 }
              }
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 hidden h-px w-36 origin-center bg-gradient-to-r from-transparent via-gold/80 to-transparent md:block"
            />

            <motion.div
              initial={false}
              animate={
                showHeroText
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 16, scale: 0.96 }
              }
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="eyebrow mb-4 text-[10px] text-emerald-100/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] sm:mb-7 sm:text-[11px]"
            >
              Botanical Arcade &amp; Flora Archive
            </motion.div>

            <h1 className="max-w-5xl text-balance font-display text-[2.55rem] leading-[1.06] tracking-tight text-forest-50 drop-shadow-[0_8px_32px_rgba(0,0,0,0.82)] sm:text-6xl md:text-7xl lg:text-8xl">
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  className="block bg-gradient-to-r from-ivory via-forest-100 to-gold bg-clip-text text-transparent will-change-transform"
                  initial={false}
                  animate={
                    showHeroText
                      ? { y: "0%", opacity: 1 }
                      : { y: "110%", opacity: 0 }
                  }
                  transition={{
                    duration: 0.72,
                    ease: [0.16, 1, 0.3, 1],
                    delay: showHeroText && isTabletOrDesktop ? 0.06 : 0,
                  }}
                >
                  Defend the Lawn.
                </motion.span>
              </span>
              <span className="mt-1 block overflow-hidden py-0.5 sm:mt-0">
                <motion.span
                  className="block font-serif italic text-gold will-change-transform"
                  initial={false}
                  animate={
                    showHeroText
                      ? { y: "0%", opacity: 1 }
                      : { y: "110%", opacity: 0 }
                  }
                  transition={{
                    duration: 0.78,
                    ease: [0.16, 1, 0.3, 1],
                    delay: showHeroText && isTabletOrDesktop ? 0.16 : 0,
                  }}
                >
                  Explore Real Flora.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={false}
              animate={
                showHeroText
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
              }
              transition={{
                duration: 0.72,
                ease: [0.22, 1, 0.36, 1],
                delay: showHeroText && isTabletOrDesktop ? 0.24 : 0,
              }}
              className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-ivory/95 drop-shadow-[0_3px_18px_rgba(0,0,0,0.88)] sm:mt-7 sm:text-xl md:text-2xl"
            >
              Play Plants vs. Zombies right in your browser, wander an archive of over 480,000 real plant species, and shape the sky with ambient weather and ASMR soundscapes.
            </motion.p>

            <motion.div
              initial={false}
              animate={
                showHeroText
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 22, scale: 0.94 }
              }
              transition={
                showHeroText
                  ? {
                      type: "spring",
                      stiffness: 220,
                      damping: 22,
                      delay: isTabletOrDesktop ? 0.44 : 0,
                    }
                  : { duration: 0.35, ease: "easeOut" }
              }
              className="mt-8 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:mt-10 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-4"
            >
              <Link
                to="/games/plants-vs-zombies"
                tabIndex={showHeroText ? 0 : -1}
                className="group glass-floating relative inline-flex items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full border border-emerald-300/50 bg-emerald-900/85 px-6 py-3.5 font-label text-xs tracking-[0.18em] text-forest-50 uppercase shadow-xl backdrop-blur-md transition hover:bg-emerald-800 sm:px-8 sm:py-4 sm:tracking-[0.22em]"
              >
                <Play className="h-4 w-4 shrink-0 fill-current text-emerald-200" />
                <span>Play Plants vs. Zombies</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/collection"
                tabIndex={showHeroText ? 0 : -1}
                className="glass relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-emerald-200/25 bg-forest-950/65 px-6 py-3.5 font-label text-xs tracking-[0.18em] text-forest-50 uppercase shadow-xl backdrop-blur-md transition hover:border-emerald-300/45 hover:bg-forest-900/75 sm:px-8 sm:py-4 sm:tracking-[0.22em]"
              >
                <Flower2 className="h-4 w-4 shrink-0 text-emerald-300" />
                <span>Botanical Library</span>
              </Link>
            </motion.div>
          </div>

          {/* Scroll cue visible at rest over the gate, fades out once portal scrolling begins */}
          <motion.div
            style={{ opacity: scrollCueOpacity }}
            className="mt-6 flex shrink-0 flex-col items-center gap-2 pt-2"
          >
            <span className="hidden text-[10px] font-medium tracking-[0.28em] uppercase text-ivory/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] md:block">
              Scroll to enter Eden
            </span>
            <div className="flex h-9 w-5 items-start justify-center rounded-full border border-emerald-200/60 bg-black/30 p-1.5 backdrop-blur-sm sm:h-10 sm:w-6 sm:p-2">
              <motion.div
                className="h-2 w-2 rounded-full bg-emerald-300"
                animate={{ y: [0, 11, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function HomeSections() {
  const weatherMode = useAppStore((s) => s.weatherMode);
  const setWeatherMode = useAppStore((s) => s.setWeatherMode);
  const audio = useAppStore((s) => s.audio);
  const setAudio = useAppStore((s) => s.setAudio);

  const pillars = [
    {
      icon: Gamepad2,
      title: "Plants vs. Zombies",
      text: "5 lanes, 11 botanical defenders including Fire Pea & Melon-pult, Boss Zombies, and free Endless Survival.",
      to: "/games/plants-vs-zombies",
      cta: "Launch Arena",
    },
    {
      icon: Flower2,
      title: "Botanical Library",
      text: "Browse 480,000+ real plant species with instant visual photo search, detailed monographs, and global records.",
      to: "/collection",
      cta: "Open Encyclopedia",
    },
    {
      icon: Volume2,
      title: "Weather & ASMR",
      text: "Switch seamlessly between Rain, Sunshine, Mist, Snow, and Clear skies paired with ambient soundscapes.",
      to: "/games",
      cta: "Explore Games Hub",
    },
  ];

  return (
    <div className="relative z-10 mt-6 space-y-14 px-5 pb-28 sm:mt-10 sm:space-y-20 sm:px-6 sm:pb-32">
      <section className="mx-auto max-w-6xl pt-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="eyebrow mb-3 text-emerald-200/75">Inside EDEN</div>
          <h2 className="font-display text-3xl text-forest-50 sm:text-4xl md:text-5xl">
            Play, study, and unwind.
          </h2>
        </motion.div>

        <div className="mt-8 grid gap-5 sm:mt-12 md:grid-cols-3 md:gap-6">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: i * 0.08 }}
            >
              <Link to={p.to} className="group block h-full">
                <Glass
                  variant="floating"
                  className="flex h-full flex-col justify-between rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-300/40 sm:p-8"
                >
                  <div>
                    <p.icon className="h-7 w-7 text-emerald-300" />
                    <h3 className="mt-4 font-display text-2xl text-forest-50 sm:mt-5">{p.title}</h3>
                    <p className="mt-2.5 font-serif text-base leading-relaxed text-forest-100/75 sm:mt-3 sm:text-lg">
                      {p.text}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-emerald-200">
                    <span>{p.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Glass>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive Global Weather & ASMR Preview */}
      <section className="mx-auto max-w-6xl">
        <Glass variant="emerald" className="rounded-[2rem] px-7 py-12 md:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-emerald-200/80">Live Atmosphere</p>
              <h2 className="mt-2 font-display text-3xl text-forest-50 md:text-4xl">
                Set the sky across every page.
              </h2>
              <p className="mt-3 max-w-xl font-serif text-lg text-forest-100/80">
                Choose a weather mode below or customize ASMR audio from the top navigation bar at any time.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAudio({ enabled: !audio.enabled })}
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-wider uppercase transition ${
                audio.enabled
                  ? "border-emerald-300/60 bg-emerald-600 text-white hover:bg-emerald-500"
                  : "border-white/20 bg-black/25 text-forest-100 hover:border-emerald-300/45"
              }`}
            >
              <Volume2 className="h-4 w-4" />
              <span>{audio.enabled ? "ASMR Sound Active" : "Enable ASMR Sound"}</span>
            </button>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {WEATHER_PRESETS.map((preset) => {
              const Icon = preset.icon;
              const active = weatherMode === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setWeatherMode(preset.id)}
                  className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-emerald-300/70 bg-emerald-700/35 text-white shadow-lg"
                      : "border-white/15 bg-black/25 text-forest-100/80 hover:border-white/30"
                  }`}
                >
                  <Icon className={`h-5 w-5 ${active ? "text-emerald-200" : "text-emerald-300/75"}`} />
                  <span className="mt-3 font-display text-xl text-forest-50">{preset.label}</span>
                  <span className="mt-1 font-serif text-sm text-forest-100/75">{preset.caption}</span>
                </button>
              );
            })}
          </div>
        </Glass>
      </section>
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-forest-950">
      <Hero />
      <HomeSections />
    </div>
  );
}

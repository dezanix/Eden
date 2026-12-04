import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { BotanicalImage } from "../../data/encyclopedia/types";
import { BotanicalImageWithFallback, type OptimizedImageWidth } from "./BotanicalImageWithFallback";

export function StoryScene({
  id,
  indexLabel,
  eyebrow,
  title,
  subtitle,
  children,
  immediate = false,
}: {
  id: string;
  indexLabel: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  immediate?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (immediate || shouldReduceMotion) {
    return (
      <section id={id} className="scroll-mt-28 border-t border-white/10 pt-14">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="font-mono text-xs tracking-[0.22em] text-emerald-300/80 tabular-nums">
            {indexLabel}
          </span>
          <p className="eyebrow text-emerald-200/75">{eyebrow}</p>
        </div>
        <h2 className="mt-2 font-display text-3xl tracking-tight text-forest-50 md:text-4xl">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-2 max-w-[65ch] font-serif text-lg leading-relaxed text-forest-100/70">
            {subtitle}
          </p>
        ) : null}
        <div className="mt-7">{children}</div>
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-28 border-t border-white/10 pt-14"
    >
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="font-mono text-xs tracking-[0.22em] text-emerald-300/80 tabular-nums">
          {indexLabel}
        </span>
        <p className="eyebrow text-emerald-200/75">{eyebrow}</p>
      </div>
      <h2 className="mt-2 font-display text-3xl tracking-tight text-forest-50 md:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2 max-w-[65ch] font-serif text-lg leading-relaxed text-forest-100/70">
          {subtitle}
        </p>
      ) : null}
      <div className="mt-7">{children}</div>
    </motion.section>
  );
}

export function StaggerRevealGrid({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.055,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerRevealItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxSpecimenPlate({
  image,
  scientificName,
  fallbackAlt,
  figureLabel,
  onInspect,
  aspectClass = "aspect-[4/3]",
  widths = [480, 640, 960],
  defaultWidth = 640,
}: {
  image?: BotanicalImage;
  scientificName: string;
  fallbackAlt: string;
  figureLabel: string;
  onInspect?: () => void;
  aspectClass?: string;
  widths?: OptimizedImageWidth[];
  defaultWidth?: OptimizedImageWidth;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-18, 18]);

  const interactive = Boolean(onInspect && image);

  return (
    <figure
      ref={containerRef}
      onClick={interactive ? onInspect : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onInspect?.();
              }
            }
          : undefined
      }
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? `Open ${figureLabel} full view` : undefined}
      className={`glass group overflow-hidden rounded-3xl transition duration-300 ${
        interactive
          ? "cursor-pointer hover:border-emerald-300/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60"
          : ""
      }`}
    >
      <div className={`eden-art-frame relative ${aspectClass} w-full overflow-hidden bg-forest-900`}>
        <motion.div style={{ y: parallaxY }} className="absolute -inset-5">
          <BotanicalImageWithFallback
            src={image?.url || image?.thumbUrl}
            alt={image?.caption || fallbackAlt}
            scientificName={scientificName}
            loading="lazy"
            widths={widths}
            defaultWidth={defaultWidth}
            sizes="(max-width: 1024px) 100vw, 440px"
            imgClassName="transition duration-700 ease-out group-hover:scale-[1.04]"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      </div>

      <figcaption className="border-t border-white/10 px-4 py-3 text-xs text-forest-100/75">
        <p className="font-serif text-sm italic text-forest-100/90">
          {figureLabel}
          {image?.caption ? ` — ${image.caption}` : ""}
        </p>
        {image ? (
          <p className="mt-1 text-[11px] text-forest-200/55">
            {image.author} · {image.license}
          </p>
        ) : null}
      </figcaption>
    </figure>
  );
}

export function StickyStoryShowcase({
  media,
  mediaPosition = "right",
  children,
}: {
  media: ReactNode;
  mediaPosition?: "left" | "right";
  children: ReactNode;
}) {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      <div
        className={`space-y-4 lg:col-span-7 ${
          mediaPosition === "left" ? "lg:order-2" : "lg:order-1"
        }`}
      >
        {children}
      </div>
      <div
        className={`lg:sticky lg:top-28 lg:col-span-5 ${
          mediaPosition === "left" ? "lg:order-1" : "lg:order-2"
        }`}
      >
        {media}
      </div>
    </div>
  );
}

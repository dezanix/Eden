import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Droplets,
  ExternalLink,
  Flower2,
  Globe2,
  Heart,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
  Thermometer,
  Trees,
  X,
} from "lucide-react";
import {
  BotanicalImageWithFallback,
  preconnectBotanicalOrigins,
  preloadBotanicalImage,
} from "../../components/collection/BotanicalImageWithFallback";
import {
  ParallaxSpecimenPlate,
  StaggerRevealGrid,
  StaggerRevealItem,
  StickyStoryShowcase,
  StoryScene,
} from "../../components/collection/ScrollStory";
import {
  BOTANICAL_ENCYCLOPEDIA,
  getBotanicalSpeciesById,
  type EnrichedBotanicalSpecies,
  type WorldFloraSpeciesDetail,
} from "../../data/encyclopedia/index";
import { edenLibraryApi } from "../../services/api";
import { useAppStore } from "../../store/useAppStore";
import { getLastLibraryUrl, markLibraryScrollRestorePending } from "../../utils/libraryNavigation";

function PlantHeroParallax({
  src,
  alt,
  scientificName,
  family,
  division,
  onOpenPlate,
  openAriaLabel,
  children,
}: {
  src?: string;
  alt: string;
  scientificName: string;
  family?: string;
  division?: string;
  onOpenPlate?: () => void;
  openAriaLabel?: string;
  children: React.ReactNode;
}) {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImgY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 64]);
  const heroImgScale = useTransform(scrollYProgress, [0, 1], [1.03, shouldReduceMotion ? 1.03 : 1.1]);

  return (
    <div
      ref={heroRef}
      onClick={onOpenPlate}
      onKeyDown={
        onOpenPlate
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpenPlate();
              }
            }
          : undefined
      }
      role={onOpenPlate ? "button" : undefined}
      tabIndex={onOpenPlate ? 0 : undefined}
      aria-label={onOpenPlate ? openAriaLabel || `Open full plate of ${alt}` : undefined}
      className={`eden-hero group relative overflow-hidden rounded-[2rem] border border-white/15 bg-forest-900 transition duration-300 ${
        onOpenPlate
          ? "cursor-pointer hover:border-emerald-300/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60"
          : ""
      }`}
    >
      <div className="relative flex min-h-[360px] w-full flex-col justify-end overflow-hidden sm:min-h-[420px] lg:min-h-[460px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div style={{ y: heroImgY, scale: heroImgScale }} className="absolute -inset-6">
            <BotanicalImageWithFallback
              src={src}
              alt={alt}
              scientificName={scientificName}
              family={family}
              division={division}
              loading="eager"
              fetchPriority="high"
              widths={[640, 960, 1400]}
              defaultWidth={960}
              sizes="(max-width: 768px) 100vw, 1152px"
              imgClassName={onOpenPlate ? "transition duration-700 ease-out group-hover:scale-[1.03]" : undefined}
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/55 to-black/20" />
        </div>
        {children}
      </div>
    </div>
  );
}

function SpecimenLightbox({
  images,
  activeIdx,
  commonName,
  scientificName,
  defaultSourceLabel,
  onClose,
  onSelectIdx,
}: {
  images: Array<{
    url: string;
    fullUrl?: string;
    thumbUrl?: string;
    caption?: string;
    author: string;
    license: string;
    sourceUrl: string;
    sourceName?: string;
  }>;
  activeIdx: number | null;
  commonName: string;
  scientificName: string;
  defaultSourceLabel: string;
  onClose: () => void;
  onSelectIdx: (updater: (prev: number | null) => number) => void;
}) {
  const touchStartXRef = useRef<number | null>(null);
  const currentImage = activeIdx !== null ? images[activeIdx] : undefined;

  useEffect(() => {
    if (!currentImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [currentImage]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {activeIdx !== null && currentImage ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${commonName} specimen photograph viewer`}
          className="fixed inset-0 z-[9600] flex items-center justify-center bg-black/92 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-forest-950/98 shadow-[0_28px_80px_rgba(0,0,0,0.85)] sm:rounded-3xl"
          >
            {/* Dedicated top header bar keeps Close button unobstructed on mobile & desktop */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-forest-950/95 px-4 py-2.5 sm:px-6 sm:py-3">
              <div className="min-w-0">
                <p className="truncate font-display text-base text-forest-50 sm:text-lg">
                  {commonName}{" "}
                  <span className="font-serif text-sm italic text-emerald-200/80">
                    ({scientificName})
                  </span>
                </p>
                {images.length > 1 ? (
                  <p className="font-mono text-[11px] tracking-wider uppercase text-forest-200/60 tabular-nums">
                    Plate {activeIdx + 1} of {images.length}
                  </p>
                ) : null}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close photograph lightbox"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:border-emerald-300/50 hover:bg-white/20"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Image stage with swipe gestures & crisp nav controls */}
            <div
              onTouchStart={(e) => {
                touchStartXRef.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                const startX = touchStartXRef.current;
                const endX = e.changedTouches[0]?.clientX;
                touchStartXRef.current = null;
                if (startX === null || endX === undefined || images.length <= 1) return;
                const delta = endX - startX;
                if (delta > 48) {
                  onSelectIdx((i) => (i === null ? 0 : (i - 1 + images.length) % images.length));
                } else if (delta < -48) {
                  onSelectIdx((i) => (i === null ? 0 : (i + 1) % images.length));
                }
              }}
              className="relative flex min-h-[220px] flex-1 items-center justify-center overflow-hidden bg-black p-2 sm:p-4"
            >
              <div className="relative h-[50dvh] w-full sm:h-[64dvh]">
                <BotanicalImageWithFallback
                  src={currentImage.fullUrl || currentImage.url}
                  alt={currentImage.caption || commonName}
                  scientificName={scientificName}
                  loading="eager"
                  fetchPriority="high"
                  widths={[960, 1400]}
                  defaultWidth={1400}
                  sizes="(max-width: 1024px) 95vw, 1024px"
                  objectFit="contain"
                />
              </div>

              {images.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectIdx((i) => (i === null ? 0 : (i - 1 + images.length) % images.length))
                    }
                    aria-label="Previous photograph"
                    className="absolute left-2.5 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-sm transition hover:border-emerald-300/45 hover:bg-black/85 sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectIdx((i) => (i === null ? 0 : (i + 1) % images.length))
                    }
                    aria-label="Next photograph"
                    className="absolute right-2.5 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-sm transition hover:border-emerald-300/45 hover:bg-black/85 sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              ) : null}
            </div>

            {/* Footer caption & attribution bar */}
            <div className="flex shrink-0 flex-col gap-2.5 border-t border-white/10 bg-forest-950/95 px-4 py-3 text-xs text-forest-100/80 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
              <div className="min-w-0">
                <p className="line-clamp-2 font-serif text-sm leading-snug text-forest-50 sm:text-base">
                  {currentImage.caption || commonName}
                </p>
                <p className="mt-0.5 line-clamp-1 text-[11px] text-forest-200/65">
                  {currentImage.author} · {currentImage.license}
                </p>
              </div>
              <a
                href={currentImage.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-emerald-200 transition hover:border-emerald-300/40 hover:bg-white/10 sm:self-center"
              >
                <Flower2 className="h-3.5 w-3.5" />
                <span>{currentImage.sourceName || defaultSourceLabel}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

interface ChapterDef {
  id: string;
  num: string;
  label: string;
}

function DetailRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <dt className="eyebrow text-[10px] text-forest-200/55">{label}</dt>
      <dd className="mt-1.5 font-serif text-[16px] leading-relaxed text-forest-50/90">{value}</dd>
    </div>
  );
}

function extractPhRange(soilPh: string): [number, number] | null {
  const match = soilPh.match(/(\d+(?:\.\d+)?)\s*(?:–|-|to)\s*(\d+(?:\.\d+)?)/i);
  if (!match) return null;
  const min = Number.parseFloat(match[1]);
  const max = Number.parseFloat(match[2]);
  if (!Number.isFinite(min) || !Number.isFinite(max) || min < 3 || max > 10 || min > max) {
    return null;
  }
  return [min, max];
}

function deriveSunLevel(sunText: string): { label: string; bars: number } {
  const lower = sunText.toLowerCase();
  if (lower.includes("full sun")) return { label: "High Solar Exposure", bars: 4 };
  if (lower.includes("bright indirect") || lower.includes("filtered") || lower.includes("partial")) {
    return { label: "Filtered / Partial Light", bars: 3 };
  }
  if (lower.includes("deep shade") || lower.includes("full shade")) {
    return { label: "Shaded Understory", bars: 1 };
  }
  if (lower.includes("shade")) return { label: "Dappled Shade", bars: 2 };
  return { label: "Moderate Daylight", bars: 3 };
}

function deriveWaterLevel(waterText: string): { label: string; drops: number } {
  const lower = waterText.toLowerCase();
  if (lower.includes("submerged") || lower.includes("aquatic") || lower.includes("standing water") || lower.includes("bog")) {
    return { label: "Aquatic / Saturated", drops: 4 };
  }
  if (lower.includes("constantly moist") || lower.includes("even moisture") || lower.includes("keep moist")) {
    return { label: "Consistent Moisture", drops: 3 };
  }
  if (lower.includes("drought") || lower.includes("dry out completely") || lower.includes("sparingly") || lower.includes("infrequent")) {
    return { label: "Low / Drought Adapted", drops: 1 };
  }
  return { label: "Balanced Moisture", drops: 2 };
}

type CareFocusTab = "all" | "climate" | "soil" | "propagation";

const WORLD_DETAIL_CACHE = new Map<string, WorldFloraSpeciesDetail>();

export default function PlantDetail() {
  const { plantId } = useParams<{ plantId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const staticPlant = useMemo(() => (plantId ? getBotanicalSpeciesById(plantId) : undefined), [plantId]);
  const [plant, setPlant] = useState<EnrichedBotanicalSpecies | undefined>(staticPlant);
  const [worldDetail, setWorldDetail] = useState<WorldFloraSpeciesDetail | null>(() =>
    plantId ? (WORLD_DETAIL_CACHE.get(plantId) ?? null) : null,
  );
  const [loadingWorld, setLoadingWorld] = useState<boolean>(() =>
    Boolean(plantId && !getBotanicalSpeciesById(plantId) && !WORLD_DETAIL_CACHE.has(plantId)),
  );
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string>("overview");
  const [careTab, setCareTab] = useState<CareFocusTab>("all");

  const favorites = useAppStore((s) => s.favorites);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const showToast = useAppStore((s) => s.showToast);

  useEffect(() => {
    preconnectBotanicalOrigins();
  }, []);

  const backLibraryUrl = useMemo(() => {
    const state = location.state as { fromLibrary?: string } | null;
    if (state?.fromLibrary && state.fromLibrary.startsWith("/collection")) {
      return state.fromLibrary;
    }
    return getLastLibraryUrl();
  }, [location.state]);

  useEffect(() => {
    setPlant(staticPlant);
    const cachedWorld = plantId ? (WORLD_DETAIL_CACHE.get(plantId) ?? null) : null;
    setWorldDetail(cachedWorld);
    setLightboxIdx(null);
    setCareTab("all");
    if (!plantId) {
      setLoadingWorld(false);
      return;
    }
    let active = true;
    if (staticPlant) {
      setLoadingWorld(false);
      edenLibraryApi
        .getPlantById(plantId)
        .then((res) => {
          if (active && res?.plant) setPlant(res.plant);
        })
        .catch(() => {
          // Static catalog remains displayed cleanly
        });
    } else if (cachedWorld) {
      if (cachedWorld.curatedSpecies) setPlant(cachedWorld.curatedSpecies);
      else if (cachedWorld.monograph) setPlant(cachedWorld.monograph);
      setLoadingWorld(false);
    } else {
      setLoadingWorld(true);
      edenLibraryApi
        .getWorldSpeciesById(plantId)
        .then((res) => {
          if (!active) return;
          if (res?.species) {
            if (WORLD_DETAIL_CACHE.size > 40) {
              const oldest = WORLD_DETAIL_CACHE.keys().next().value;
              if (oldest !== undefined) WORLD_DETAIL_CACHE.delete(oldest);
            }
            WORLD_DETAIL_CACHE.set(plantId, res.species);
          }
          if (res?.species?.curatedSpecies) {
            setPlant(res.species.curatedSpecies);
          } else if (res?.species?.monograph) {
            setPlant(res.species.monograph);
          } else if (res?.species) {
            setWorldDetail(res.species);
          }
          setLoadingWorld(false);
        })
        .catch(() => {
          if (active) setLoadingWorld(false);
        });
    }
    return () => {
      active = false;
    };
  }, [plantId, staticPlant]);

  const hasUses = Boolean(
    plant &&
      (plant.uses.ornamental ||
        plant.uses.culinary ||
        plant.uses.medicinal ||
        plant.uses.fragranceAndCosmetics ||
        plant.uses.industrialOrTimber ||
        plant.uses.culturalSignificance ||
        plant.uses.environmental),
  );

  const chapters: ChapterDef[] = useMemo(() => {
    const base: ChapterDef[] = [
      { id: "overview", num: "01", label: "Overview" },
      { id: "identity", num: "02", label: "Identity" },
      { id: "origin", num: "03", label: "Origin & Habitat" },
      { id: "characteristics", num: "04", label: "Characteristics" },
      { id: "growing", num: "05", label: "Growing Guide" },
    ];
    let n = 6;
    if (hasUses) {
      base.push({ id: "uses", num: String(n++).padStart(2, "0"), label: "Uses" });
    }
    base.push(
      { id: "safety", num: String(n++).padStart(2, "0"), label: "Toxicity & Safety" },
      { id: "ecology", num: String(n++).padStart(2, "0"), label: "Ecology" },
      { id: "facts", num: String(n++).padStart(2, "0"), label: "Facts" },
      { id: "sources", num: String(n++).padStart(2, "0"), label: "Gallery & Sources" },
    );
    return base;
  }, [hasUses]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    if (!plant?.id) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-22% 0px -62% 0px" },
    );
    for (const c of chapters) {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [plant?.id, chapters]);

  // Preload adjacent high-resolution images when lightbox is open
  const activeImages = plant?.images ?? worldDetail?.images ?? [];

  useEffect(() => {
    if (lightboxIdx === null || activeImages.length <= 1) return;
    const nextIdx = (lightboxIdx + 1) % activeImages.length;
    const prevIdx = (lightboxIdx - 1 + activeImages.length) % activeImages.length;
    const nextImg = activeImages[nextIdx];
    const prevImg = activeImages[prevIdx];
    if (nextImg) preloadBotanicalImage(nextImg.fullUrl || nextImg.url, 1400);
    if (prevImg) preloadBotanicalImage(prevImg.fullUrl || prevImg.url, 1400);
  }, [lightboxIdx, activeImages]);

  useEffect(() => {
    if (lightboxIdx === null || activeImages.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((i) => (i === null ? 0 : (i + 1) % activeImages.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) => (i === null ? 0 : (i - 1 + activeImages.length) % activeImages.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, activeImages.length]);

  const handleBackToLibrary = () => {
    markLibraryScrollRestorePending();
    navigate(backLibraryUrl);
  };

  if (!plant && loadingWorld) {
    return (
      <div className="min-h-screen bg-forest-950 px-5 pb-32 pt-24 md:px-8">
        <div className="mx-auto max-w-6xl">
          <button
            type="button"
            onClick={handleBackToLibrary}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wider uppercase text-forest-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Library
          </button>
          <div className="aspect-[21/10] min-h-[380px] w-full animate-pulse rounded-[2rem] border border-white/10 bg-forest-900" />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="h-24 animate-pulse rounded-2xl bg-white/5" />
            <div className="h-24 animate-pulse rounded-2xl bg-white/5" />
            <div className="h-24 animate-pulse rounded-2xl bg-white/5" />
          </div>
        </div>
      </div>
    );
  }

  if (!plant && worldDetail) {
    const heroImg = worldDetail.images[0];
    const isWorldBookmarked = favorites.includes(worldDetail.id);
    const toggleWorldFavorite = () => {
      toggleFavorite(worldDetail.id);
      showToast(
        isWorldBookmarked
          ? `Removed ${worldDetail.commonName} from bookmarks`
          : `Saved ${worldDetail.commonName} to bookmarks`,
        "info",
      );
    };

    return (
      <div className="relative min-h-screen overflow-x-clip bg-forest-950 pb-32 pt-24">
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed left-0 right-0 top-0 z-[9100] h-[2px] origin-left bg-gradient-to-r from-emerald-400/90 via-gold/90 to-emerald-200/90"
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
            <button
              type="button"
              onClick={handleBackToLibrary}
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wider uppercase text-forest-100 transition hover:border-emerald-300/45 hover:text-forest-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Library
            </button>

            <button
              type="button"
              onClick={toggleWorldFavorite}
              className={`glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wide transition ${
                isWorldBookmarked ? "border-gold/55 text-gold" : "text-forest-100 hover:border-gold/40"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isWorldBookmarked ? "fill-current" : ""}`} />
              {isWorldBookmarked ? "Bookmarked" : "Bookmark"}
            </button>
          </div>

          <section id="overview" className="scroll-mt-28">
            <PlantHeroParallax
              src={heroImg?.url || heroImg?.thumbUrl}
              alt={`${worldDetail.commonName} (${worldDetail.scientificName})`}
              scientificName={worldDetail.scientificName}
              family={worldDetail.taxonomy.family}
              division={worldDetail.division}
              onOpenPlate={heroImg ? () => setLightboxIdx(0) : undefined}
              openAriaLabel={`Open full plate of ${worldDetail.commonName}`}
            >
              <div className="relative z-10 flex flex-col justify-end px-5 pb-6 pt-16 sm:px-8 sm:pb-9 sm:pt-24 md:px-12 md:pb-11 md:pt-28">
                <p className="eyebrow text-[10px] leading-relaxed text-emerald-200/90 sm:text-[11px]">
                  WORLD FLORA ARCHIVE · {worldDetail.division} · {worldDetail.taxonomy.family}
                </p>
                <h1 className="mt-2 font-display text-[1.85rem] leading-[1.1] text-white sm:text-4xl md:text-5xl lg:text-6xl">
                  {worldDetail.commonName}
                </h1>
                <p className="mt-1.5 font-serif text-base italic text-emerald-100/90 sm:text-xl md:text-2xl">
                  {worldDetail.acceptedScientificName}
                </p>
                <p className="mt-3 max-w-[65ch] font-serif text-[15px] leading-relaxed text-white/85 sm:mt-4 sm:text-lg">
                  {worldDetail.description}
                </p>
              </div>
            </PlantHeroParallax>
            {heroImg ? (
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-black/50 px-4 py-3 text-xs text-white/75 sm:px-6">
                <span>
                  {heroImg.isGenusRepresentative
                    ? `Genus Representative Specimen (${worldDetail.taxonomy.genus})`
                    : "Field Photograph"}
                  : {heroImg.author} · {heroImg.license}
                </span>
              </div>
            ) : null}
          </section>

          <main className="mt-12 space-y-14">
            <StoryScene
              id="world-identity"
              indexLabel="01"
              eyebrow="Scientific Nomenclature"
              title="Taxonomic Classification"
              immediate
            >
              <StaggerRevealGrid className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                <StaggerRevealItem><DetailRow label="Common Name" value={worldDetail.commonName} /></StaggerRevealItem>
                <StaggerRevealItem><DetailRow label="Canonical Name" value={worldDetail.scientificName} /></StaggerRevealItem>
                <StaggerRevealItem><DetailRow label="Accepted Scientific Name" value={worldDetail.acceptedScientificName} /></StaggerRevealItem>
                <StaggerRevealItem><DetailRow label="Division / Clade" value={worldDetail.division} /></StaggerRevealItem>
                <StaggerRevealItem><DetailRow label="Kingdom" value={worldDetail.taxonomy.kingdom} /></StaggerRevealItem>
                <StaggerRevealItem><DetailRow label="Phylum" value={worldDetail.taxonomy.phylum} /></StaggerRevealItem>
                <StaggerRevealItem><DetailRow label="Class" value={worldDetail.taxonomy.className} /></StaggerRevealItem>
                <StaggerRevealItem><DetailRow label="Order" value={worldDetail.taxonomy.order} /></StaggerRevealItem>
                <StaggerRevealItem><DetailRow label="Family" value={worldDetail.taxonomy.family} /></StaggerRevealItem>
                <StaggerRevealItem><DetailRow label="Genus" value={worldDetail.taxonomy.genus} /></StaggerRevealItem>
                <StaggerRevealItem><DetailRow label="Authorship" value={worldDetail.authorship} /></StaggerRevealItem>
                <StaggerRevealItem><DetailRow label="Taxonomic Status" value={worldDetail.taxonomicStatus} /></StaggerRevealItem>
              </StaggerRevealGrid>

              {worldDetail.synonyms.length > 0 ? (
                <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="eyebrow text-[10px] text-forest-200/55">Documented Synonyms</p>
                  <p className="mt-1.5 font-serif text-base italic text-forest-100/80">
                    {worldDetail.synonyms.join(" · ")}
                  </p>
                </div>
              ) : null}
            </StoryScene>

            {(worldDetail.distributionAreas.length > 0 ||
              worldDetail.conservationStatus ||
              worldDetail.observationsCount) ? (
              <StoryScene
                id="world-ecology"
                indexLabel="02"
                eyebrow="Global Biodiversity Telemetry"
                title="Distribution & Conservation Context"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <DetailRow
                    label="Documented Occurrence Regions (GBIF)"
                    value={worldDetail.distributionAreas.join(", ")}
                  />
                  <DetailRow label="Conservation Assessment" value={worldDetail.conservationStatus} />
                  <DetailRow
                    label="Verified Citizen-Science Observations"
                    value={
                      worldDetail.observationsCount
                        ? `${worldDetail.observationsCount.toLocaleString()} field records on iNaturalist`
                        : undefined
                    }
                  />
                </div>
              </StoryScene>
            ) : null}

            {worldDetail.images.length > 0 ? (
              <StoryScene
                id="world-gallery"
                indexLabel="03"
                eyebrow="Field Photography"
                title="Verified Specimen Plates"
              >
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {worldDetail.images.map((img, i) => (
                    <figure
                      key={`${img.url}-${i}`}
                      onClick={() => setLightboxIdx(i)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setLightboxIdx(i);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Open ${worldDetail.commonName} plate ${i + 1}`}
                      className="glass group cursor-pointer overflow-hidden rounded-2xl transition duration-300 hover:border-emerald-300/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60"
                    >
                      <div className="relative block aspect-[4/3] w-full overflow-hidden bg-forest-900">
                        <BotanicalImageWithFallback
                          src={img.thumbUrl || img.url}
                          alt={img.caption || `${worldDetail.commonName} plate ${i + 1}`}
                          scientificName={worldDetail.scientificName}
                          family={worldDetail.taxonomy.family}
                          division={worldDetail.division}
                          loading="lazy"
                          widths={[360, 480, 640]}
                          defaultWidth={480}
                          sizes="(max-width: 640px) 100vw, 360px"
                          imgClassName="transition duration-500 group-hover:scale-[1.04]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
                      </div>
                      <figcaption className="px-4 py-3 text-xs text-forest-100/75">
                        <span className="line-clamp-1">{img.author} · {img.license}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </StoryScene>
            ) : null}

            <StoryScene
              id="world-sources"
              indexLabel="04"
              eyebrow="Scientific Provenance"
              title="Authoritative Global Records"
            >
              <div className="rounded-3xl border border-white/10 bg-black/20 p-6">
                <ul className="space-y-3 text-sm">
                  {worldDetail.references.map((ref) => (
                    <li
                      key={ref.url}
                      className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-2.5"
                    >
                      <div>
                        <span className="font-medium text-forest-50">{ref.title}</span>
                        <span className="ml-2 text-xs text-forest-200/60">— {ref.institution}</span>
                      </div>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-emerald-200/90 underline-offset-4 hover:underline"
                      >
                        Visit Record <ExternalLink className="h-3 w-3" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </StoryScene>
          </main>
        </div>

        {/* Lightbox for Global World Flora plates */}
        <SpecimenLightbox
          images={worldDetail.images}
          activeIdx={lightboxIdx}
          commonName={worldDetail.commonName}
          scientificName={worldDetail.scientificName}
          defaultSourceLabel="Source Record"
          onClose={() => setLightboxIdx(null)}
          onSelectIdx={(updater) => setLightboxIdx(updater)}
        />
      </div>
    );
  }

  if (!plant) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-forest-950 px-6 py-28 text-center">
        <p className="eyebrow text-emerald-200/75">Botanical Library</p>
        <h1 className="mt-3 font-display text-4xl text-forest-50">Specimen Record Not Found</h1>
        <p className="mt-3 max-w-md font-serif text-lg text-forest-100/70">
          This botanical entry could not be located in the encyclopedia archive.
        </p>
        <button
          type="button"
          onClick={handleBackToLibrary}
          className="glass-floating mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm text-forest-50 transition hover:scale-105"
        >
          <ArrowLeft className="h-4 w-4" /> Return to Botanical Library
        </button>
      </div>
    );
  }

  const isBookmarked = favorites.includes(plant.id);
  const currentIndex = BOTANICAL_ENCYCLOPEDIA.findIndex((s) => s.id === plant.id);
  const prevPlant = currentIndex > 0 ? BOTANICAL_ENCYCLOPEDIA[currentIndex - 1] : undefined;
  const nextPlant =
    currentIndex >= 0 && currentIndex < BOTANICAL_ENCYCLOPEDIA.length - 1
      ? BOTANICAL_ENCYCLOPEDIA[currentIndex + 1]
      : undefined;

  const handleToggleFavorite = () => {
    toggleFavorite(plant.id);
    showToast(
      isBookmarked ? `Removed ${plant.commonName} from bookmarks` : `Saved ${plant.commonName} to bookmarks`,
      "info",
    );
  };

  const heroImage = plant.images[0];
  const originPlateIndex = plant.images.length > 1 ? 1 : 0;
  const morphologyPlateIndex = plant.images.length > 2 ? 2 : 0;
  const ecologyPlateIndex = plant.images.length > 3 ? 3 : plant.images.length > 1 ? 1 : 0;

  const phRange = extractPhRange(plant.growingGuide.soilPh);
  const sunLevel = deriveSunLevel(plant.growingGuide.sunlight);
  const waterLevel = deriveWaterLevel(plant.growingGuide.watering);

  const toxicityTone =
    plant.toxicity.severity === "Non-toxic"
      ? "text-emerald-200 border-emerald-400/30 bg-emerald-500/10"
      : plant.toxicity.severity === "Mildly toxic"
        ? "text-amber-200 border-amber-300/35 bg-amber-400/10"
        : "text-rose-200 border-rose-400/40 bg-rose-500/10";

  const chapterMap = new Map(chapters.map((c) => [c.id, c.num]));
  const activeChapterObj = chapters.find((c) => c.id === activeSection) ?? chapters[0];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-forest-950 pb-32 pt-24">
      {/* Continuous Reading Progress Line */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-[9100] h-[2px] origin-left bg-gradient-to-r from-emerald-400/90 via-gold/90 to-emerald-200/90"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        {/* Top Action Strip */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
          <button
            type="button"
            onClick={handleBackToLibrary}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wider uppercase text-forest-100 transition hover:border-emerald-300/45 hover:text-forest-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Library
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleToggleFavorite}
              className={`glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wide transition ${
                isBookmarked ? "border-gold/55 text-gold" : "text-forest-100 hover:border-gold/40"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isBookmarked ? "fill-current" : ""}`} />
              {isBookmarked ? "Bookmarked" : "Bookmark"}
            </button>
          </div>
        </div>

        {/* SCENE 1 — Cinematic Hero & Introduction */}
        <section id="overview" className="scroll-mt-28">
          <PlantHeroParallax
            src={heroImage?.url || heroImage?.thumbUrl}
            alt={`${plant.commonName} (${plant.scientificName})`}
            scientificName={plant.scientificName}
            family={plant.taxonomy.family}
            division={plant.category}
            onOpenPlate={heroImage ? () => setLightboxIdx(0) : undefined}
            openAriaLabel={`Open full plate of ${plant.commonName}`}
          >
            <div className="relative z-10 flex flex-col justify-end px-5 pb-6 pt-16 sm:px-8 sm:pb-9 sm:pt-24 md:px-12 md:pb-11 md:pt-28">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="eyebrow text-[10px] leading-relaxed text-emerald-200/90 sm:text-[11px]">
                  01 / SPECIMEN MONOGRAPH · {plant.category}
                  {plant.secondaryCategories.length > 0
                    ? ` · ${plant.secondaryCategories.join(" · ")}`
                    : ""}
                  {` · ${plant.taxonomy.family}`}
                </p>
                <h1 className="mt-2 font-display text-[1.85rem] leading-[1.1] text-white sm:text-4xl md:text-5xl lg:text-6xl">
                  {plant.commonName}
                </h1>
                <p className="mt-1.5 font-serif text-base italic text-emerald-100/90 sm:text-xl md:text-2xl">
                  {plant.acceptedScientificName}
                </p>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3 flex flex-col gap-4 sm:mt-4 md:flex-row md:items-end md:justify-between"
              >
                <p className="max-w-[65ch] font-serif text-[15px] leading-relaxed text-white/85 sm:text-lg">
                  {plant.description}
                </p>

                <a
                  href="#identity"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/20 bg-black/45 px-4 py-2 text-[11px] font-medium tracking-[0.16em] uppercase text-emerald-100/90 backdrop-blur-md transition hover:border-emerald-300/50 hover:bg-black/65 md:self-end"
                >
                  <span>Explore Story</span>
                  <ArrowDown className={`h-3.5 w-3.5 ${shouldReduceMotion ? "" : "animate-bounce"}`} />
                </a>
              </motion.div>
            </div>
          </PlantHeroParallax>

          {heroImage ? (
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-black/50 px-4 py-3 text-xs text-white/75 sm:px-6">
              <span>
                Specimen Photograph: {heroImage.author} · {heroImage.license}
              </span>
              <a
                href={heroImage.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-emerald-200/90 underline-offset-4 hover:underline"
              >
                Wikimedia Commons <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          ) : null}
        </section>

        {/* Main Editorial Storytelling Layout + Sticky Chapter Sidebar (Desktop lg+) */}
        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-[225px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <nav
              aria-label="Botanical chapters"
              className="glass-dark sticky top-28 rounded-2xl p-4"
            >
              <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
                <p className="eyebrow text-[10px] text-forest-200/60">Exhibition Chapters</p>
                <span className="font-mono text-[10px] text-emerald-300/80 tabular-nums">
                  {activeChapterObj?.num ?? "01"}/{String(chapters.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="space-y-1">
                {chapters.map((c) => {
                  const active = activeSection === c.id;
                  return (
                    <li key={c.id}>
                      <a
                        href={`#${c.id}`}
                        className={`flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs transition ${
                          active
                            ? "bg-emerald-400/15 font-medium text-emerald-100"
                            : "text-forest-100/65 hover:bg-white/5 hover:text-forest-50"
                        }`}
                      >
                        <span className="font-mono text-[10px] opacity-60 tabular-nums">{c.num}</span>
                        <span className="truncate">{c.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <main className="space-y-16">
            {/* SCENE 2 — Botanical Identity */}
            <StoryScene
              id="identity"
              indexLabel={chapterMap.get("identity") ?? "02"}
              eyebrow="Taxonomy & Nomenclature"
              title="Botanical Identity"
              subtitle="Scientific classification placing this specimen within its botanical lineage."
            >
              {/* Taxonomic Lineage Strip */}
              <div className="glass-dark mb-5 flex flex-wrap items-center gap-2 rounded-2xl px-4 py-3 text-xs text-forest-100/80">
                <span className="eyebrow mr-1 text-[10px] text-emerald-300/80">Lineage</span>
                {[
                  plant.taxonomy.kingdom,
                  plant.taxonomy.order,
                  plant.taxonomy.family,
                  plant.taxonomy.genus,
                  plant.taxonomy.species,
                ]
                  .filter(Boolean)
                  .map((rank, i, arr) => (
                    <span key={`${rank}-${i}`} className="inline-flex items-center gap-2">
                      <span className={i >= 3 ? "font-serif text-sm italic text-forest-50" : "font-medium"}>
                        {rank}
                      </span>
                      {i < arr.length - 1 ? <span className="text-forest-200/35">/</span> : null}
                    </span>
                  ))}
              </div>

              <StaggerRevealGrid className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                <StaggerRevealItem>
                  <DetailRow label="Common Name" value={plant.commonName} />
                </StaggerRevealItem>
                <StaggerRevealItem>
                  <DetailRow label="Scientific Name" value={plant.scientificName} />
                </StaggerRevealItem>
                <StaggerRevealItem>
                  <DetailRow label="Accepted Name" value={plant.acceptedScientificName} />
                </StaggerRevealItem>
                <StaggerRevealItem>
                  <DetailRow label="Plant Type" value={plant.plantType} />
                </StaggerRevealItem>
                <StaggerRevealItem>
                  <DetailRow label="Order" value={plant.taxonomy.order} />
                </StaggerRevealItem>
                <StaggerRevealItem>
                  <DetailRow label="Family" value={plant.taxonomy.family} />
                </StaggerRevealItem>
                <StaggerRevealItem>
                  <DetailRow label="Genus" value={plant.taxonomy.genus} />
                </StaggerRevealItem>
                <StaggerRevealItem>
                  <DetailRow label="Species" value={plant.taxonomy.species} />
                </StaggerRevealItem>
                <StaggerRevealItem>
                  <DetailRow label="Kingdom" value={plant.taxonomy.kingdom} />
                </StaggerRevealItem>
              </StaggerRevealGrid>

              {plant.synonyms.length > 0 ? (
                <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="eyebrow text-[10px] text-forest-200/55">Botanical Synonyms</p>
                  <p className="mt-1.5 font-serif text-base italic text-forest-100/80">
                    {plant.synonyms.join(" · ")}
                  </p>
                </div>
              ) : null}
            </StoryScene>

            {/* SCENE 3 — Origin & Natural Habitat (Sticky Two-Column Showcase) */}
            <StoryScene
              id="origin"
              indexLabel={chapterMap.get("origin") ?? "03"}
              eyebrow="Biogeography & Native Range"
              title="Origin & Natural Habitat"
              subtitle="Geographic distribution, native ecosystems, and wild environmental preferences."
            >
              <StickyStoryShowcase
                mediaPosition="right"
                media={
                  <ParallaxSpecimenPlate
                    image={plant.images[originPlateIndex]}
                    scientificName={plant.scientificName}
                    fallbackAlt={`${plant.commonName} in natural habitat`}
                    figureLabel="Plate I · Native Context"
                    onInspect={() => setLightboxIdx(originPlateIndex)}
                  />
                }
              >
                <div className="glass-dark rounded-3xl p-6">
                  <div className="flex items-start gap-3">
                    <Globe2 className="mt-1 h-5 w-5 shrink-0 text-emerald-300/80" />
                    <p className="max-w-[65ch] font-serif text-lg leading-relaxed text-forest-50/90">
                      {plant.origin.nativeStatusNote}
                    </p>
                  </div>
                </div>

                <StaggerRevealGrid className="grid gap-3 sm:grid-cols-2">
                  <StaggerRevealItem>
                    <DetailRow label="Native Regions" value={plant.origin.nativeRegions.join(", ")} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow label="Countries & Floristic Zones" value={plant.origin.countriesOrRegions} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow label="Natural Habitat" value={plant.origin.naturalHabitat} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow label="Climate Preference" value={plant.origin.climatePreference} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow label="Wild Soil Preference" value={plant.origin.soilPreference} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow label="Elevation Range" value={plant.origin.elevation} />
                  </StaggerRevealItem>
                </StaggerRevealGrid>
              </StickyStoryShowcase>
            </StoryScene>

            {/* SCENE 4 — Physical Characteristics (Alternating Sticky Two-Column Showcase) */}
            <StoryScene
              id="characteristics"
              indexLabel={chapterMap.get("characteristics") ?? "04"}
              eyebrow="Botanical Morphology"
              title="Physical Characteristics"
              subtitle="Form, foliage architecture, floral structure, fruiting bodies, and root systems."
            >
              <StickyStoryShowcase
                mediaPosition="left"
                media={
                  <ParallaxSpecimenPlate
                    image={plant.images[morphologyPlateIndex]}
                    scientificName={plant.scientificName}
                    fallbackAlt={`${plant.commonName} structural anatomy`}
                    figureLabel="Plate II · Morphological Detail"
                    onInspect={() => setLightboxIdx(morphologyPlateIndex)}
                  />
                }
              >
                <StaggerRevealGrid className="grid gap-3 sm:grid-cols-2">
                  <StaggerRevealItem>
                    <DetailRow label="Mature Height" value={plant.characteristics.height} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow label="Spread & Growth Habit" value={plant.characteristics.spreadOrHabit} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow label="Leaf Structure" value={plant.characteristics.leafStructure} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow label="Flower / Reproductive Structure" value={plant.characteristics.flowerStructure} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow label="Colors" value={plant.characteristics.flowerColors.join(", ")} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow label="Blooming / Spore Season" value={plant.characteristics.bloomingSeason} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow label="Fruit / Cone / Pod" value={plant.characteristics.fruit} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow label="Seeds / Spores" value={plant.characteristics.seeds} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow label="Root System" value={plant.characteristics.rootSystem} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow
                      label="Lifespan & Growth Rate"
                      value={`${plant.characteristics.lifespan} · ${plant.characteristics.growthRate} growth`}
                    />
                  </StaggerRevealItem>
                </StaggerRevealGrid>
              </StickyStoryShowcase>
            </StoryScene>

            {/* SCENE 5 — Interactive Visual Growing Guide */}
            <StoryScene
              id="growing"
              indexLabel={chapterMap.get("growing") ?? "05"}
              eyebrow="Horticulture & Care"
              title="Interactive Visual Growing Guide"
              subtitle="Environmental conditions, substrate chemistry, propagation methods, and seasonal maintenance."
            >
              {/* Care Focus Filter Pills */}
              <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Growing guide focus">
                {(
                  [
                    { id: "all", label: "Complete Care Overview" },
                    { id: "climate", label: "Light, Water & Climate" },
                    { id: "soil", label: "Soil, pH & Nutrition" },
                    { id: "propagation", label: "Propagation, Pruning & Pitfalls" },
                  ] as const
                ).map((t) => {
                  const active = careTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCareTab(t.id)}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-medium tracking-wide transition ${
                        active
                          ? "border-emerald-300/55 bg-emerald-400/15 text-forest-50"
                          : "border-white/10 bg-black/20 text-forest-100/70 hover:border-white/25 hover:text-forest-50"
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>

              {/* Environmental Visual Indicator Cards */}
              {careTab === "all" || careTab === "climate" || careTab === "soil" ? (
                <StaggerRevealGrid className="grid gap-4 sm:grid-cols-2">
                  {careTab === "all" || careTab === "climate" ? (
                    <>
                      <StaggerRevealItem>
                        <div className="glass h-full rounded-2xl p-5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-amber-200/90">
                              <Sun className="h-4 w-4" /> Sunlight
                            </span>
                            <div className="flex items-center gap-1" aria-hidden="true">
                              {[1, 2, 3, 4].map((bar) => (
                                <span
                                  key={bar}
                                  className={`h-2 w-4 rounded-full ${
                                    bar <= sunLevel.bars ? "bg-amber-300" : "bg-white/15"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="mt-1 text-[11px] uppercase tracking-wider text-amber-200/65">
                            {sunLevel.label}
                          </p>
                          <p className="mt-2.5 font-serif text-base leading-relaxed text-forest-50/90">
                            {plant.growingGuide.sunlight}
                          </p>
                        </div>
                      </StaggerRevealItem>

                      <StaggerRevealItem>
                        <div className="glass h-full rounded-2xl p-5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-sky-200/90">
                              <Droplets className="h-4 w-4" /> Watering
                            </span>
                            <div className="flex items-center gap-1" aria-hidden="true">
                              {[1, 2, 3, 4].map((drop) => (
                                <span
                                  key={drop}
                                  className={`h-2 w-4 rounded-full ${
                                    drop <= waterLevel.drops ? "bg-sky-300" : "bg-white/15"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="mt-1 text-[11px] uppercase tracking-wider text-sky-200/65">
                            {waterLevel.label}
                          </p>
                          <p className="mt-2.5 font-serif text-base leading-relaxed text-forest-50/90">
                            {plant.growingGuide.watering}
                          </p>
                        </div>
                      </StaggerRevealItem>
                    </>
                  ) : null}

                  {careTab === "all" || careTab === "soil" ? (
                    <StaggerRevealItem>
                      <div className="glass h-full rounded-2xl p-5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-emerald-200/90">
                            <Sprout className="h-4 w-4" /> Soil & Substrate
                          </span>
                          <span className="font-mono text-xs text-emerald-200/85 tabular-nums">
                            pH {plant.growingGuide.soilPh}
                          </span>
                        </div>
                        {phRange ? (
                          <div className="mt-3">
                            <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/10">
                              <div
                                className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-amber-300 via-emerald-400 to-sky-300"
                                style={{
                                  left: `${Math.max(0, Math.min(100, ((phRange[0] - 4) / 5) * 100))}%`,
                                  width: `${Math.max(8, Math.min(100, ((phRange[1] - phRange[0]) / 5) * 100))}%`,
                                }}
                              />
                            </div>
                            <div className="mt-1 flex justify-between font-mono text-[10px] text-forest-200/50 tabular-nums">
                              <span>4.0 Acidic</span>
                              <span>6.5 Neutral</span>
                              <span>9.0 Alkaline</span>
                            </div>
                          </div>
                        ) : null}
                        <p className="mt-2.5 font-serif text-base leading-relaxed text-forest-50/90">
                          {plant.growingGuide.soilType}
                        </p>
                      </div>
                    </StaggerRevealItem>
                  ) : null}

                  {careTab === "all" || careTab === "climate" ? (
                    <StaggerRevealItem>
                      <div className="glass h-full rounded-2xl p-5">
                        <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-rose-200/90">
                          <Thermometer className="h-4 w-4" /> Temperature & Humidity
                        </div>
                        <p className="mt-1 text-[11px] uppercase tracking-wider text-rose-200/65">
                          Humidity: {plant.growingGuide.humidity}
                        </p>
                        <p className="mt-2.5 font-serif text-base leading-relaxed text-forest-50/90">
                          {plant.growingGuide.temperatureRange}
                        </p>
                      </div>
                    </StaggerRevealItem>
                  ) : null}
                </StaggerRevealGrid>
              ) : null}

              {/* Detailed Cultivation Grid */}
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                {careTab === "all" || careTab === "soil" ? (
                  <>
                    <DetailRow label="Fertilizer & Nutrition" value={plant.growingGuide.fertilizer} />
                    <DetailRow label="Container & Site Requirements" value={plant.growingGuide.potOrGardenRequirements} />
                  </>
                ) : null}
                {careTab === "all" || careTab === "propagation" ? (
                  <>
                    <DetailRow label="Propagation Methods" value={plant.growingGuide.propagation.join("; ")} />
                    <DetailRow label="Best Planting Season" value={plant.growingGuide.plantingSeason} />
                    <DetailRow label="Pruning & Maintenance" value={plant.growingGuide.pruning} />
                    <DetailRow label="Repotting Cadence" value={plant.growingGuide.repotting} />
                  </>
                ) : null}
              </dl>

              {(careTab === "all" || careTab === "propagation") &&
              plant.growingGuide.commonMistakes.length > 0 ? (
                <div className="mt-5 rounded-2xl border border-amber-300/20 bg-amber-400/5 p-5">
                  <p className="eyebrow text-[10px] text-amber-200/85">Common Cultivation Pitfalls</p>
                  <ul className="mt-3 space-y-2 font-serif text-base text-forest-100/85">
                    {plant.growingGuide.commonMistakes.map((mistake) => (
                      <li key={mistake} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300/75" />
                        <span>{mistake}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </StoryScene>

            {/* SCENE 6 — Uses & Applications (Dynamic real-data vignettes) */}
            {hasUses ? (
              <StoryScene
                id="uses"
                indexLabel={chapterMap.get("uses") ?? "06"}
                eyebrow="Ethnobotany & Craft"
                title="Human Uses & Cultural Significance"
                subtitle="Documented horticultural, culinary, material, cultural, and scientific applications."
              >
                <StaggerRevealGrid className="grid gap-3 sm:grid-cols-2">
                  {plant.uses.ornamental ? (
                    <StaggerRevealItem>
                      <DetailRow label="Ornamental & Landscape" value={plant.uses.ornamental} />
                    </StaggerRevealItem>
                  ) : null}
                  {plant.uses.culinary ? (
                    <StaggerRevealItem>
                      <DetailRow label="Culinary" value={plant.uses.culinary} />
                    </StaggerRevealItem>
                  ) : null}
                  {plant.uses.fragranceAndCosmetics ? (
                    <StaggerRevealItem>
                      <DetailRow label="Fragrance & Cosmetics" value={plant.uses.fragranceAndCosmetics} />
                    </StaggerRevealItem>
                  ) : null}
                  {plant.uses.industrialOrTimber ? (
                    <StaggerRevealItem>
                      <DetailRow label="Timber, Fiber & Craft" value={plant.uses.industrialOrTimber} />
                    </StaggerRevealItem>
                  ) : null}
                  {plant.uses.culturalSignificance ? (
                    <StaggerRevealItem>
                      <DetailRow label="Cultural Significance" value={plant.uses.culturalSignificance} />
                    </StaggerRevealItem>
                  ) : null}
                  {plant.uses.environmental ? (
                    <StaggerRevealItem>
                      <DetailRow label="Environmental Applications" value={plant.uses.environmental} />
                    </StaggerRevealItem>
                  ) : null}
                </StaggerRevealGrid>

                {plant.uses.medicinal ? (
                  <div className="glass-dark mt-6 rounded-3xl p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-2xl text-forest-50">
                        Medicinal & Pharmacognostic Notes
                      </h3>
                      <span className="text-[11px] tracking-wider uppercase text-emerald-200/75">
                        Educational Botanical Overview
                      </span>
                    </div>
                    <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                      <DetailRow label="Traditional Use" value={plant.uses.medicinal.traditionalUse} />
                      <DetailRow label="Research-Supported Chemistry" value={plant.uses.medicinal.researchSupported} />
                      <DetailRow label="Clinical Applications" value={plant.uses.medicinal.clinicalApplications} />
                      <DetailRow label="Contraindications & Risks" value={plant.uses.medicinal.contraindications} />
                    </dl>
                    <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-forest-100/60">
                      Medical Disclaimer: Botanical and ethnobotanical records are presented strictly for scientific and educational reference and do not constitute clinical medical advice. Always consult a qualified healthcare professional before using medicinal preparations.
                    </p>
                  </div>
                ) : null}
              </StoryScene>
            ) : null}

            {/* SCENE 7 — Toxicity & Safety Profile (Always immediately visible when reached) */}
            <StoryScene
              id="safety"
              indexLabel={chapterMap.get("safety") ?? "07"}
              eyebrow="Toxicology & Safe Handling"
              title="Safety & Toxicity Profile"
              immediate
            >
              <div className={`rounded-3xl border p-6 ${toxicityTone}`}>
                <div className="flex items-center gap-3">
                  {plant.toxicity.severity === "Non-toxic" ? (
                    <ShieldCheck className="h-6 w-6 shrink-0" />
                  ) : plant.toxicity.severity === "Highly toxic" ? (
                    <ShieldAlert className="h-6 w-6 shrink-0" />
                  ) : (
                    <AlertTriangle className="h-6 w-6 shrink-0" />
                  )}
                  <div>
                    <p className="eyebrow text-[10px] opacity-80">Safety Classification</p>
                    <p className="font-display text-2xl">{plant.toxicity.severity}</p>
                  </div>
                </div>

                <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                  <DetailRow label="Primary Toxic / Irritating Parts" value={plant.toxicity.toxicParts} />
                  <DetailRow label="Human Safety" value={plant.toxicity.humans} />
                  <DetailRow label="Cats & Dogs (Companion Animals)" value={plant.toxicity.catsAndDogs} />
                  <DetailRow
                    label="Skin Contact & Handling"
                    value={`${plant.toxicity.skinIrritation} ${plant.toxicity.safeHandling}`}
                  />
                </dl>
              </div>
            </StoryScene>

            {/* SCENE 8 — Ecological Importance */}
            <StoryScene
              id="ecology"
              indexLabel={chapterMap.get("ecology") ?? "08"}
              eyebrow="Biosphere & Conservation"
              title="Ecological Role & Conservation"
              subtitle="Pollination relationships, wildlife dependencies, ecosystem services, and conservation standing."
            >
              <StickyStoryShowcase
                mediaPosition="right"
                media={
                  <ParallaxSpecimenPlate
                    image={plant.images[ecologyPlateIndex]}
                    scientificName={plant.scientificName}
                    fallbackAlt={`${plant.commonName} ecological role`}
                    figureLabel="Plate III · Ecological Specimen"
                    onInspect={() => setLightboxIdx(ecologyPlateIndex)}
                  />
                }
              >
                <div className="glass-dark rounded-3xl p-5">
                  <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-emerald-200/85">
                    <Trees className="h-4 w-4" /> Living Ecosystem Context
                  </div>
                  <p className="mt-2 font-serif text-base leading-relaxed text-forest-100/85">
                    {plant.ecologicalImportance.environmentalBenefits}
                  </p>
                </div>

                <StaggerRevealGrid className="grid gap-3 sm:grid-cols-2">
                  <StaggerRevealItem>
                    <DetailRow label="Pollinators" value={plant.ecologicalImportance.pollinators} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow label="Wildlife Interactions" value={plant.ecologicalImportance.wildlifeInteractions} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow label="Conservation Status" value={plant.ecologicalImportance.conservationStatus} />
                  </StaggerRevealItem>
                  <StaggerRevealItem>
                    <DetailRow label="Ecosystem Benefits" value={plant.ecologicalImportance.environmentalBenefits} />
                  </StaggerRevealItem>
                </StaggerRevealGrid>
              </StickyStoryShowcase>
            </StoryScene>

            {/* SCENE 9 — Interesting Facts */}
            <StoryScene
              id="facts"
              indexLabel={chapterMap.get("facts") ?? "09"}
              eyebrow="Curatorial Highlights"
              title="Notable Botanical Observations"
            >
              {plant.interestingFacts.length > 0 ? (
                <StaggerRevealGrid className="grid gap-4 sm:grid-cols-2">
                  {plant.interestingFacts.map((fact, idx) => (
                    <StaggerRevealItem key={fact}>
                      <div className="glass-dark flex h-full flex-col justify-between rounded-3xl p-5">
                        <div className="flex items-center justify-between gap-2 text-gold">
                          <span className="font-mono text-xs tracking-[0.2em] tabular-nums">
                            NOTE {String(idx + 1).padStart(2, "0")}
                          </span>
                          <Sparkles className="h-3.5 w-3.5 opacity-80" />
                        </div>
                        <p className="mt-3 font-serif text-lg leading-relaxed text-forest-50/90">
                          {fact}
                        </p>
                      </div>
                    </StaggerRevealItem>
                  ))}
                </StaggerRevealGrid>
              ) : (
                <p className="font-serif text-lg text-forest-100/70">
                  Additional curatorial annotations are being catalogued for this species.
                </p>
              )}
            </StoryScene>

            {/* SCENE 10 — Photographic Archive, References & Attributions */}
            <StoryScene
              id="sources"
              indexLabel={chapterMap.get("sources") ?? "10"}
              eyebrow="Archival Plates & Provenance"
              title="Field Gallery & Authoritative Sources"
            >
              {plant.images.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {plant.images.map((img, i) => (
                    <figure
                      key={`${img.url}-${i}`}
                      onClick={() => setLightboxIdx(i)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setLightboxIdx(i);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Open ${plant.commonName} photograph ${i + 1}`}
                      className="glass group cursor-pointer overflow-hidden rounded-2xl transition duration-300 hover:border-emerald-300/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60"
                    >
                      <div className="relative block aspect-[4/3] w-full overflow-hidden bg-forest-900">
                        <BotanicalImageWithFallback
                          src={img.thumbUrl || img.url}
                          alt={img.caption || `${plant.commonName} photograph ${i + 1}`}
                          scientificName={plant.scientificName}
                          loading="lazy"
                          widths={[360, 480, 640]}
                          defaultWidth={480}
                          sizes="(max-width: 640px) 100vw, 440px"
                          imgClassName="transition duration-500 group-hover:scale-[1.04]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
                      </div>
                      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs text-forest-100/75">
                        <span className="line-clamp-1">{img.caption}</span>
                        <span className="shrink-0 text-[11px] text-forest-200/55">
                          {img.author} · {img.license}
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : (
                <p className="font-serif text-lg text-forest-100/70">
                  Archival photographic plates are currently queued for this specimen.
                </p>
              )}

              <div className="mt-8 rounded-3xl border border-white/10 bg-black/20 p-6">
                <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-emerald-200/80">
                  <BookOpen className="h-4 w-4" /> Authoritative References & Image Credits
                </div>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {plant.references.map((ref) => (
                    <li
                      key={ref.url}
                      className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-2"
                    >
                      <div>
                        <span className="font-medium text-forest-50">{ref.title}</span>
                        <span className="ml-2 text-xs text-forest-200/60">— {ref.institution}</span>
                      </div>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-emerald-200/90 underline-offset-4 hover:underline"
                      >
                        Visit Record <ExternalLink className="h-3 w-3" />
                      </a>
                    </li>
                  ))}
                  {plant.images.map((img, i) => (
                    <li
                      key={`credit-${img.sourceUrl}-${i}`}
                      className="flex flex-wrap items-center justify-between gap-2 text-xs text-forest-100/65"
                    >
                      <span>
                        Photo {i + 1}: {img.author} ({img.license})
                      </span>
                      <a
                        href={img.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-emerald-200/80 underline-offset-4 hover:underline"
                      >
                        Commons File <ExternalLink className="h-3 w-3" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </StoryScene>

            {/* Prev / Next Species Footer Navigation */}
            <nav
              aria-label="Adjacent botanical species"
              className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8"
            >
              {prevPlant ? (
                <Link
                  to={`/collection/${prevPlant.id}`}
                  state={{ fromLibrary: backLibraryUrl }}
                  className="glass group flex items-center gap-3 rounded-2xl px-4 py-3 transition hover:border-emerald-300/40"
                >
                  <ArrowLeft className="h-4 w-4 text-forest-200/70 transition group-hover:-translate-x-0.5" />
                  <div className="text-left">
                    <p className="text-[10px] tracking-widest uppercase text-forest-200/55">Previous Species</p>
                    <p className="font-display text-lg text-forest-50">{prevPlant.commonName}</p>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextPlant ? (
                <Link
                  to={`/collection/${nextPlant.id}`}
                  state={{ fromLibrary: backLibraryUrl }}
                  className="glass group flex items-center gap-3 rounded-2xl px-4 py-3 transition hover:border-emerald-300/40"
                >
                  <div className="text-right">
                    <p className="text-[10px] tracking-widest uppercase text-forest-200/55">Next Species</p>
                    <p className="font-display text-lg text-forest-50">{nextPlant.commonName}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-forest-200/70 transition group-hover:translate-x-0.5" />
                </Link>
              ) : null}
            </nav>
          </main>
        </div>
      </div>

      {/* Fullscreen Photo Lightbox Modal (Portal breaks out of <main> stacking context) */}
      <SpecimenLightbox
        images={plant.images}
        activeIdx={lightboxIdx}
        commonName={plant.commonName}
        scientificName={plant.scientificName}
        defaultSourceLabel="Source Record"
        onClose={() => setLightboxIdx(null)}
        onSelectIdx={(updater) => setLightboxIdx(updater)}
      />
    </div>
  );
}

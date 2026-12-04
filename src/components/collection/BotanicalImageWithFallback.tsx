import { useEffect, useMemo, useState } from "react";
import { Leaf } from "lucide-react";

export type OptimizedImageWidth = 32 | 360 | 480 | 640 | 960 | 1400;

const ALLOWED_IMAGE_HOSTS = new Set([
  "upload.wikimedia.org",
  "thumb.wikimedia.org",
  "inaturalist-open-data.s3.amazonaws.com",
  "static.inaturalist.org",
]);
const loadedUrlCache = new Set<string>();
const preloadedCache = new Set<string>();

export function isWikimediaImageUrl(src?: string): src is string {
  if (!src) return false;
  try {
    const parsed = new URL(src);
    return parsed.protocol === "https:" && ALLOWED_IMAGE_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

export function buildOptimizedImageUrl(src: string, width: OptimizedImageWidth): string {
  if (!isWikimediaImageUrl(src)) return src;
  return `/api/library/image?url=${encodeURIComponent(src)}&w=${width}`;
}

export function buildOptimizedSrcSet(src: string, widths: OptimizedImageWidth[]): string | undefined {
  if (!isWikimediaImageUrl(src)) return undefined;
  return widths.map((w) => `${buildOptimizedImageUrl(src, w)} ${w}w`).join(", ");
}

export function preloadBotanicalImage(src?: string, width: OptimizedImageWidth = 960): void {
  if (typeof window === "undefined" || !src) return;
  const target = buildOptimizedImageUrl(src, width);
  if (preloadedCache.has(target) || loadedUrlCache.has(target)) return;
  preloadedCache.add(target);
  const img = new Image();
  img.referrerPolicy = "no-referrer";
  img.decoding = "async";
  img.src = target;
}

interface BotanicalImageProps {
  src?: string;
  alt: string;
  scientificName: string;
  family?: string;
  division?: string;
  className?: string;
  imgClassName?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  sizes?: string;
  widths?: OptimizedImageWidth[];
  defaultWidth?: OptimizedImageWidth;
  lqip?: boolean;
  objectFit?: "cover" | "contain";
}

export function BotanicalImageWithFallback({
  src,
  alt,
  scientificName,
  family,
  division,
  className = "",
  imgClassName = "",
  loading = "lazy",
  fetchPriority = "auto",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  widths = [360, 480, 640],
  defaultWidth = 480,
  lqip = true,
  objectFit = "cover",
}: BotanicalImageProps) {
  const canOptimize = useMemo(() => isWikimediaImageUrl(src), [src]);
  const primarySrc = useMemo(() => {
    if (!src) return "";
    return canOptimize ? buildOptimizedImageUrl(src, defaultWidth) : src;
  }, [src, canOptimize, defaultWidth]);

  const srcSet = useMemo(() => {
    if (!src || !canOptimize) return undefined;
    return buildOptimizedSrcSet(src, widths);
  }, [src, canOptimize, widths]);

  const lqipSrc = useMemo(() => {
    if (!src || !canOptimize || !lqip) return undefined;
    return buildOptimizedImageUrl(src, 32);
  }, [src, canOptimize, lqip]);

  const [useDirectFallback, setUseDirectFallback] = useState(false);
  const [failed, setFailed] = useState(false);

  const effectiveSrc = useDirectFallback ? src ?? "" : primarySrc;
  const effectiveSrcSet = useDirectFallback ? undefined : srcSet;

  const [loaded, setLoaded] = useState(() => Boolean(effectiveSrc && loadedUrlCache.has(effectiveSrc)));

  useEffect(() => {
    setUseDirectFallback(false);
    setFailed(false);
    setLoaded(Boolean(primarySrc && loadedUrlCache.has(primarySrc)));
  }, [primarySrc]);

  if (!src || failed) {
    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_25%,rgba(52,120,84,0.34),rgba(9,24,18,0.96))] p-6 text-center text-forest-200/80 ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-2xl border border-emerald-200/15"
        />
        <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-emerald-300/25 bg-emerald-400/10">
          <Leaf className="h-6 w-6 text-emerald-200/80" />
        </div>
        {(division || family) ? (
          <span className="mt-3 text-[10px] tracking-[0.2em] uppercase text-emerald-200/65">
            {[division, family].filter(Boolean).join(" · ")}
          </span>
        ) : null}
        <span className="mt-1 font-serif text-base italic text-forest-50/90">{scientificName}</span>
        <span className="mt-1 text-[10px] tracking-[0.18em] uppercase text-forest-200/50">
          Taxonomic Herbarium Plate
        </span>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-forest-900 ${className}`}>
      {/* Instant dominant-tone backdrop & blurred micro-preview while decoding */}
      {!loaded ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_35%_30%,rgba(87,163,118,0.28),rgba(10,31,22,0.92))]"
        >
          {lqipSrc && !useDirectFallback ? (
            <img
              src={lqipSrc}
              alt=""
              aria-hidden="true"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full scale-110 object-cover opacity-85 blur-xl"
            />
          ) : null}
        </div>
      ) : null}

      <img
        src={effectiveSrc}
        srcSet={effectiveSrcSet}
        sizes={effectiveSrcSet ? sizes : undefined}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onLoad={() => {
          if (effectiveSrc) loadedUrlCache.add(effectiveSrc);
          setLoaded(true);
        }}
        onError={() => {
          if (!useDirectFallback && canOptimize && src) {
            setUseDirectFallback(true);
          } else {
            setFailed(true);
          }
        }}
        className={`relative h-full w-full ${
          objectFit === "contain" ? "object-contain" : "object-cover"
        } transition-opacity duration-300 ease-out ${loaded ? "opacity-100" : "opacity-0"} ${imgClassName}`}
      />
    </div>
  );
}

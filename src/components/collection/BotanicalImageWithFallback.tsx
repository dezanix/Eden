import { useCallback, useEffect, useMemo, useState } from "react";
import { Leaf } from "lucide-react";
import { isStaticHostingMode } from "../../services/staticHosting";

export type OptimizedImageWidth = 32 | 360 | 480 | 640 | 960 | 1400;

const DIRECT_CDN_HOSTS = new Set([
  "inaturalist-open-data.s3.amazonaws.com",
  "static.inaturalist.org",
]);

const WIKIMEDIA_PROXY_HOSTS = new Set([
  "upload.wikimedia.org",
  "thumb.wikimedia.org",
]);

const BOTANICAL_PRECONNECT_ORIGINS = [
  "https://api.inaturalist.org",
  "https://inaturalist-open-data.s3.amazonaws.com",
  "https://static.inaturalist.org",
  "https://thumb.wikimedia.org",
  "https://upload.wikimedia.org",
];

const loadedUrlCache = new Set<string>();
const preloadedCache = new Set<string>();
let preconnected = false;

export function preconnectBotanicalOrigins(): void {
  if (typeof document === "undefined" || preconnected) return;
  preconnected = true;
  for (const href of BOTANICAL_PRECONNECT_ORIGINS) {
    if (!document.head.querySelector(`link[rel="preconnect"][href="${href}"]`)) {
      const link = document.createElement("link");
      link.rel = "preconnect";
      link.href = href;
      link.crossOrigin = "anonymous";
      document.head.appendChild(link);
    }
  }
}

export function isDirectCdnImageUrl(src?: string): src is string {
  if (!src) return false;
  try {
    const parsed = new URL(src);
    return parsed.protocol === "https:" && DIRECT_CDN_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

export function isWikimediaImageUrl(src?: string): src is string {
  if (!src) return false;
  try {
    const parsed = new URL(src);
    return parsed.protocol === "https:" && WIKIMEDIA_PROXY_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function adaptCdnWidthUrl(src: string, width: OptimizedImageWidth): string {
  if (width <= 360) {
    return src.replace(/\/(square|small|medium|large|original)\.(jpg|jpeg|png|webp)$/i, "/small.$2");
  }
  if (width <= 640) {
    return src.replace(/\/(square|medium|large|original)\.(jpg|jpeg|png|webp)$/i, "/medium.$2");
  }
  if (width <= 960) {
    return src.replace(/\/(square|original)\.(jpg|jpeg|png|webp)$/i, "/large.$2");
  }
  return src;
}

function toWikimediaThumbWidth(width: OptimizedImageWidth): number {
  if (width <= 360) return 320;
  if (width <= 640) return 500;
  if (width <= 960) return 960;
  return 1280;
}

function adaptWikimediaCdnWidthUrl(src: string, width: OptimizedImageWidth): string {
  if (width >= 1400 && !src.includes("/thumb/")) {
    return src;
  }
  const targetPx = toWikimediaThumbWidth(width);
  try {
    const parsed = new URL(src);
    const pathname = parsed.pathname;

    // Existing /wikipedia/commons/thumb/.../<N>px-<file>
    const thumbMatch = pathname.match(/^(\/wikipedia\/commons\/thumb\/[^/]+\/[^/]+\/[^/]+\/)(\d+)px-([^/]+)$/i);
    if (thumbMatch) {
      return `${parsed.origin}${thumbMatch[1]}${targetPx}px-${thumbMatch[3]}`;
    }

    // Raw original /wikipedia/commons/<a/ab>/<file.(jpg|jpeg|png|webp)>
    const rawMatch = pathname.match(/^\/wikipedia\/commons\/([0-9a-f]\/[0-9a-f]{2})\/([^/]+\.(?:jpg|jpeg|png|webp))$/i);
    if (rawMatch) {
      return `${parsed.origin}/wikipedia/commons/thumb/${rawMatch[1]}/${rawMatch[2]}/${targetPx}px-${rawMatch[2]}`;
    }
  } catch {
    // Fallback cleanly to original URL
  }
  return src;
}

export function buildOptimizedImageUrl(src: string, width: OptimizedImageWidth): string {
  if (isDirectCdnImageUrl(src)) {
    return adaptCdnWidthUrl(src, width);
  }
  if (!isWikimediaImageUrl(src)) return src;
  if (isStaticHostingMode()) {
    return adaptWikimediaCdnWidthUrl(src, width);
  }
  return `/api/library/image?url=${encodeURIComponent(src)}&w=${width}&fmt=webp`;
}

export function buildOptimizedSrcSet(src: string, widths: OptimizedImageWidth[]): string | undefined {
  if (isDirectCdnImageUrl(src)) {
    return widths.map((w) => `${adaptCdnWidthUrl(src, w)} ${w}w`).join(", ");
  }
  if (!isWikimediaImageUrl(src)) return undefined;
  if (isStaticHostingMode()) {
    const first = adaptWikimediaCdnWidthUrl(src, widths[0]);
    if (first === src) return undefined;
    return widths.map((w) => `${adaptWikimediaCdnWidthUrl(src, w)} ${w}w`).join(", ");
  }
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
  widths,
  defaultWidth = 480,
  objectFit = "cover",
}: BotanicalImageProps) {
  const canOptimize = useMemo(() => isWikimediaImageUrl(src) || isDirectCdnImageUrl(src), [src]);
  const primarySrc = useMemo(() => {
    if (!src) return "";
    return buildOptimizedImageUrl(src, defaultWidth);
  }, [src, defaultWidth]);

  const srcSet = useMemo(() => {
    if (!src || !canOptimize || !widths || widths.length <= 1) return undefined;
    return buildOptimizedSrcSet(src, widths);
  }, [src, canOptimize, widths]);

  const [useDirectFallback, setUseDirectFallback] = useState(false);
  const [failed, setFailed] = useState(false);

  const effectiveSrc = useDirectFallback ? (src ?? "") : primarySrc;
  const effectiveSrcSet = useDirectFallback ? undefined : srcSet;

  const [loaded, setLoaded] = useState(() => Boolean(effectiveSrc && loadedUrlCache.has(effectiveSrc)));

  useEffect(() => {
    setUseDirectFallback(false);
    setFailed(false);
    setLoaded(Boolean(primarySrc && loadedUrlCache.has(primarySrc)));
  }, [primarySrc]);

  const handleImgRef = useCallback(
    (el: HTMLImageElement | null) => {
      if (el && el.complete && el.naturalWidth > 0) {
        if (effectiveSrc) loadedUrlCache.add(effectiveSrc);
        setLoaded(true);
      }
    },
    [effectiveSrc],
  );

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
        {division || family ? (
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
      {!loaded ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-[radial-gradient(circle_at_35%_30%,rgba(87,163,118,0.22),rgba(10,31,22,0.92))]"
        />
      ) : null}

      <img
        ref={handleImgRef}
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
          if (!useDirectFallback && effectiveSrc !== src && src) {
            setUseDirectFallback(true);
          } else {
            setFailed(true);
          }
        }}
        className={`relative h-full w-full ${
          objectFit === "contain" ? "object-contain" : "object-cover"
        } transition-opacity duration-150 ease-out ${loaded ? "opacity-100" : "opacity-0"} ${imgClassName}`}
      />
    </div>
  );
}

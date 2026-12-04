import crypto from "node:crypto";
import express, { Router } from "express";
import sharp from "sharp";
import {
  BOTANICAL_CATEGORIES,
  BOTANICAL_ENCYCLOPEDIA,
  getBotanicalCategoryCounts,
  getBotanicalFamilyCount,
  getBotanicalSpeciesById,
  queryBotanicalLibrary,
  type BotanicalImage,
  type LibrarySortOption,
} from "../../../../src/data/encyclopedia/index.ts";
import { apiRateLimiter, createRateLimiter } from "../../middleware/rateLimit.ts";
import {
  getBotanicalSuggestions,
  getWorldFloraOverview,
  getWorldSpeciesDetail,
  isValidWorldSpeciesId,
  queryWorldFlora,
} from "./globalFloraService.ts";
import { searchPlantsByImage } from "./imageSearchService.ts";

const runtimeGalleryCache = new Map<string, BotanicalImage[]>();

const ALLOWED_IMAGE_HOSTS = new Set([
  "upload.wikimedia.org",
  "thumb.wikimedia.org",
  "inaturalist-open-data.s3.amazonaws.com",
  "static.inaturalist.org",
]);
const ALLOWED_WIDTHS = [32, 360, 480, 640, 960, 1400] as const;
type AllowedWidth = (typeof ALLOWED_WIDTHS)[number];
type ImageFormat = "avif" | "webp" | "jpeg";

interface CachedTransformedImage {
  buffer: Buffer;
  contentType: string;
  etag: string;
  bytes: number;
}

class BoundedBufferCache<T extends { bytes: number }> {
  private map = new Map<string, T>();
  private totalBytes = 0;

  constructor(
    private readonly maxEntries: number,
    private readonly maxBytes: number,
  ) {}

  get(key: string): T | undefined {
    const val = this.map.get(key);
    if (!val) return undefined;
    // Refresh LRU recency
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }

  set(key: string, value: T): void {
    if (value.bytes > this.maxBytes) return;
    const existing = this.map.get(key);
    if (existing) {
      this.totalBytes -= existing.bytes;
      this.map.delete(key);
    }
    this.map.set(key, value);
    this.totalBytes += value.bytes;
    while (this.map.size > this.maxEntries || this.totalBytes > this.maxBytes) {
      const oldestKey = this.map.keys().next().value;
      if (!oldestKey) break;
      const oldest = this.map.get(oldestKey);
      this.map.delete(oldestKey);
      if (oldest) this.totalBytes -= oldest.bytes;
    }
  }
}

const sourceBufferCache = new BoundedBufferCache<{ buffer: Buffer; bytes: number }>(90, 48 * 1024 * 1024);
const transformedImageCache = new BoundedBufferCache<CachedTransformedImage>(400, 48 * 1024 * 1024);
const inFlightSourceFetches = new Map<string, Promise<Buffer>>();
const inFlightTransforms = new Map<string, Promise<CachedTransformedImage>>();

export function validateAllowedWikimediaUrl(raw: string): URL | null {
  if (!raw || raw.length > 2048) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return null;
    if (parsed.username || parsed.password) return null;
    if (!ALLOWED_IMAGE_HOSTS.has(parsed.hostname.toLowerCase())) return null;
    return parsed;
  } catch {
    return null;
  }
}

function snapWidth(rawWidth: unknown): AllowedWidth {
  const num = Number(rawWidth);
  if (!Number.isFinite(num) || num <= 0) return 640;
  for (const w of ALLOWED_WIDTHS) {
    if (num <= w) return w;
  }
  return 1400;
}

function negotiateFormat(fmtParam: unknown, acceptHeader: string | undefined, width: AllowedWidth): ImageFormat {
  if (fmtParam === "webp" || fmtParam === "jpeg" || fmtParam === "avif") {
    return fmtParam;
  }
  // Tiny blur placeholders compress smallest and fastest as WebP
  if (width <= 32) return "webp";
  const accept = (acceptHeader ?? "").toLowerCase();
  if (accept.includes("image/avif")) return "avif";
  if (accept.includes("image/webp")) return "webp";
  return "jpeg";
}

async function fetchWikimediaBufferSafe(initialUrl: URL): Promise<Buffer> {
  const cacheKey = initialUrl.toString();
  const cached = sourceBufferCache.get(cacheKey);
  if (cached) return cached.buffer;

  const pending = inFlightSourceFetches.get(cacheKey);
  if (pending) return pending;

  const task = (async () => {
    let currentUrl: URL = initialUrl;
    for (let hop = 0; hop < 3; hop += 1) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      let res: globalThis.Response;
      try {
        res = await fetch(currentUrl.toString(), {
          headers: { "User-Agent": "EdenBotanicalLibrary/1.0" },
          redirect: "manual",
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timeout);
      }

      if (res.status >= 300 && res.status < 400) {
        const location = res.headers.get("location");
        if (!location) throw new Error("Redirect without location");
        const resolved = new URL(location, currentUrl);
        const validated = validateAllowedWikimediaUrl(resolved.toString());
        if (!validated) throw new Error("Disallowed redirect host");
        currentUrl = validated;
        continue;
      }

      if (!res.ok) {
        throw new Error(`Upstream image status ${res.status}`);
      }

      const contentType = res.headers.get("content-type") ?? "";
      if (!contentType.toLowerCase().startsWith("image/")) {
        throw new Error("Upstream response is not an image");
      }

      const contentLength = Number(res.headers.get("content-length") ?? "0");
      if (contentLength > 16 * 1024 * 1024) {
        throw new Error("Upstream image exceeds 16MB limit");
      }

      const arrayBuf = await res.arrayBuffer();
      if (arrayBuf.byteLength > 16 * 1024 * 1024) {
        throw new Error("Upstream image payload exceeds 16MB limit");
      }

      const buffer = Buffer.from(arrayBuf);
      sourceBufferCache.set(cacheKey, { buffer, bytes: buffer.byteLength });
      return buffer;
    }
    throw new Error("Too many redirects");
  })();

  inFlightSourceFetches.set(cacheKey, task);
  try {
    return await task;
  } finally {
    inFlightSourceFetches.delete(cacheKey);
  }
}

async function getOptimizedImage(
  sourceUrl: URL,
  width: AllowedWidth,
  format: ImageFormat,
): Promise<{ result: CachedTransformedImage; cacheHit: boolean }> {
  const key = `${sourceUrl.toString()}|${width}|${format}`;
  const cached = transformedImageCache.get(key);
  if (cached) {
    return { result: cached, cacheHit: true };
  }

  const pending = inFlightTransforms.get(key);
  if (pending) {
    return { result: await pending, cacheHit: true };
  }

  const task = (async () => {
    const rawBuffer = await fetchWikimediaBufferSafe(sourceUrl);
    let pipeline = sharp(rawBuffer, {
      failOn: "none",
      limitInputPixels: 40_000_000,
    })
      .rotate()
      .resize({
        width,
        withoutEnlargement: true,
        fit: "inside",
      });

    if (width <= 32) {
      pipeline = pipeline.blur(1.4);
    }

    let outBuffer: Buffer;
    let contentType: string;

    if (format === "avif") {
      outBuffer = await pipeline.avif({ quality: 52, effort: 2 }).toBuffer();
      contentType = "image/avif";
    } else if (format === "webp") {
      const quality = width <= 32 ? 42 : width <= 480 ? 78 : 82;
      outBuffer = await pipeline.webp({ quality, effort: 3 }).toBuffer();
      contentType = "image/webp";
    } else {
      outBuffer = await pipeline.jpeg({ quality: 82, mozjpeg: true }).toBuffer();
      contentType = "image/jpeg";
    }

    const etag = `"${crypto.createHash("sha1").update(outBuffer).digest("hex")}"`;
    const entry: CachedTransformedImage = {
      buffer: outBuffer,
      contentType,
      etag,
      bytes: outBuffer.byteLength,
    };
    transformedImageCache.set(key, entry);
    return entry;
  })();

  inFlightTransforms.set(key, task);
  try {
    const result = await task;
    return { result, cacheHit: false };
  } finally {
    inFlightTransforms.delete(key);
  }
}

let warmupStarted = false;
function schedulePageOneWarmup() {
  if (warmupStarted || process.env.VITEST) return;
  warmupStarted = true;
  const firstTwelveUrls = BOTANICAL_ENCYCLOPEDIA.slice(0, 12)
    .map((s) => s.images[0]?.thumbUrl || s.images[0]?.url)
    .filter((u): u is string => Boolean(u));

  const run = async () => {
    const concurrency = 3;
    let index = 0;
    const workers = Array.from({ length: concurrency }, async () => {
      while (index < firstTwelveUrls.length) {
        const current = firstTwelveUrls[index++];
        const validated = validateAllowedWikimediaUrl(current);
        if (!validated) continue;
        try {
          await getOptimizedImage(validated, 32, "webp");
          await getOptimizedImage(validated, 480, "webp");
        } catch {
          // Best-effort cache warm-up; ignore transient network errors
        }
      }
    });
    await Promise.all(workers);
  };

  setTimeout(() => {
    void run();
  }, 800).unref?.();
}

const mediaRateLimiter = createRateLimiter({
  windowMs: 60_000,
  max: 1200,
  keyPrefix: "media",
});

export function createLibraryMediaRouter() {
  const router = Router();
  schedulePageOneWarmup();

  router.get("/library/image", mediaRateLimiter, async (req, res) => {
    const rawUrl = typeof req.query.url === "string" ? req.query.url : "";
    const validatedUrl = validateAllowedWikimediaUrl(rawUrl);
    if (!validatedUrl) {
      res.status(400).json({
        error: {
          code: "INVALID_IMAGE_URL",
          message: "Only HTTPS Wikimedia Commons image URLs are supported.",
        },
      });
      return;
    }

    const width = snapWidth(req.query.w);
    const format = negotiateFormat(req.query.fmt, req.headers.accept, width);

    try {
      const { result, cacheHit } = await getOptimizedImage(validatedUrl, width, format);
      res.setHeader("Content-Type", result.contentType);
      res.setHeader("Cache-Control", "public, max-age=604800, stale-while-revalidate=2592000");
      res.setHeader("Vary", "Accept");
      res.setHeader("ETag", result.etag);
      res.setHeader("X-Image-Cache", cacheHit ? "HIT" : "MISS");

      if (req.headers["if-none-match"] === result.etag) {
        res.status(304).end();
        return;
      }

      res.status(200).send(result.buffer);
    } catch {
      res.status(502).json({
        error: {
          code: "IMAGE_FETCH_FAILED",
          message: "Unable to optimize botanical specimen image at this time.",
        },
      });
    }
  });

  // Visual plant search (accepts up to 6MB JSON base64 payload before global 512kb JSON parser)
  router.post(
    "/library/search-by-image",
    apiRateLimiter,
    express.json({ limit: "6mb" }),
    async (req, res) => {
      const imageDataUrl = typeof req.body?.imageDataUrl === "string" ? req.body.imageDataUrl : "";
      if (!imageDataUrl) {
        res.status(400).json({
          error: {
            code: "MISSING_IMAGE",
            message: "Please provide a plant photograph to search visually.",
          },
        });
        return;
      }

      try {
        const result = await searchPlantsByImage(imageDataUrl);
        res.setHeader("Cache-Control", "no-store");
        res.json(result);
      } catch (err) {
        res.status(400).json({
          error: {
            code: "INVALID_IMAGE",
            message:
              err instanceof Error
                ? err.message
                : "Could not analyze this image. Please try a JPG, PNG, or WebP photograph.",
          },
        });
      }
    },
  );

  return router;
}

function cleanWikiUrl(url: string): string {
  const full = url.startsWith("//") ? `https:${url}` : url;
  return full.split("?")[0] ?? full;
}

function stripHtml(html?: string): string {
  if (!html) return "";
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchSupplementaryCommonsImages(scientificName: string): Promise<BotanicalImage[]> {
  try {
    const cleanName = scientificName.replace(/×/g, "").replace(/\s+/g, " ").trim();
    const searchUrl = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(cleanName)}&srnamespace=6&srlimit=6&format=json`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const searchRes = await fetch(searchUrl, {
      headers: { "User-Agent": "EdenBotanicalLibrary/1.0" },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!searchRes.ok) return [];
    const searchData = (await searchRes.json()) as { query?: { search?: { title?: string }[] } };
    const titles = (searchData.query?.search ?? [])
      .map((s) => s.title)
      .filter((t): t is string => Boolean(t && /\.(jpg|jpeg|png|webp)$/i.test(t) && !/map|icon|logo|herbarium|symphysodon/i.test(t)));

    if (titles.length === 0) return [];
    const infoUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(titles.join("|"))}&prop=imageinfo&iiprop=url|extmetadata|dimensions&iiurlwidth=800&format=json`;
    const controller2 = new AbortController();
    const timer2 = setTimeout(() => controller2.abort(), 3500);
    const infoRes = await fetch(infoUrl, {
      headers: { "User-Agent": "EdenBotanicalLibrary/1.0" },
      signal: controller2.signal,
    });
    clearTimeout(timer2);
    if (!infoRes.ok) return [];
    const infoData = (await infoRes.json()) as {
      query?: {
        pages?: Record<
          string,
          {
            title: string;
            imageinfo?: {
              url?: string;
              thumburl?: string;
              width?: number;
              height?: number;
              descriptionurl?: string;
              extmetadata?: {
                LicenseShortName?: { value?: string };
                Artist?: { value?: string };
                ImageDescription?: { value?: string };
              };
            }[];
          }
        >;
      };
    };

    const images: BotanicalImage[] = [];
    for (const page of Object.values(infoData.query?.pages ?? {})) {
      const ii = page.imageinfo?.[0];
      if (!ii?.thumburl || !ii.url) continue;
      if ((ii.width && ii.width < 320) || (ii.height && ii.height < 240)) continue;
      const meta = ii.extmetadata ?? {};
      images.push({
        url: cleanWikiUrl(ii.thumburl),
        fullUrl: cleanWikiUrl(ii.url),
        thumbUrl: cleanWikiUrl(ii.thumburl),
        caption: stripHtml(meta.ImageDescription?.value).slice(0, 120) || `${scientificName} — Specimen view`,
        author: stripHtml(meta.Artist?.value).slice(0, 80) || "Wikimedia Commons contributor",
        license: stripHtml(meta.LicenseShortName?.value) || "Wikimedia Commons License",
        sourceUrl: ii.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, "_"))}`,
        sourceName: "Wikimedia Commons",
      });
    }
    return images;
  } catch {
    return [];
  }
}

export function createLibraryRouter() {
  const router = Router();

  router.get("/library/categories", (_req, res) => {
    res.setHeader("Cache-Control", "public, max-age=300");
    res.json({
      categories: BOTANICAL_CATEGORIES,
      counts: getBotanicalCategoryCounts(),
      totalSpecies: BOTANICAL_ENCYCLOPEDIA.length,
      totalFamilies: getBotanicalFamilyCount(),
    });
  });

  router.get("/library/suggest", async (req, res) => {
    const q = typeof req.query.q === "string" ? req.query.q : "";
    const limit = Number(req.query.limit ?? 8) || 8;
    const suggestions = await getBotanicalSuggestions(q, limit);
    res.setHeader("Cache-Control", "public, max-age=60");
    res.json({ suggestions });
  });

  router.get("/library/plants", (req, res) => {
    const q =
      typeof req.query.q === "string"
        ? req.query.q
        : typeof req.query.search === "string"
          ? req.query.search
          : "";
    const category = typeof req.query.category === "string" ? req.query.category : "All Plants";
    const trait = typeof req.query.trait === "string" ? req.query.trait : undefined;
    const sortRaw = typeof req.query.sort === "string" ? req.query.sort : "featured";
    const sort: LibrarySortOption =
      sortRaw === "name" || sortRaw === "scientific" || sortRaw === "family" ? sortRaw : "featured";
    const page = Number(req.query.page ?? 1) || 1;
    const limit = Number(req.query.limit ?? 12) || 12;
    const favoritesOnly = req.query.favoritesOnly === "true" || req.query.favoritesOnly === "1";
    const favoriteIds =
      typeof req.query.favorites === "string"
        ? req.query.favorites
            .split(",")
            .map((v) => v.trim())
            .filter(Boolean)
        : [];

    const result = queryBotanicalLibrary({
      q,
      category,
      trait,
      sort,
      page,
      limit,
      favoritesOnly,
      favoriteIds,
    });

    res.setHeader("Cache-Control", "public, max-age=60");
    res.json(result);
  });

  router.get("/library/plants/:id", async (req, res) => {
    const id = req.params.id?.trim() ?? "";
    const species = getBotanicalSpeciesById(id);
    if (!species) {
      res.status(404).json({ error: { code: "NOT_FOUND", message: "Botanical species not found" } });
      return;
    }

    let images = species.images;
    if (images.length < 4 && req.query.enrich !== "0") {
      let cached = runtimeGalleryCache.get(species.id);
      if (!cached) {
        const extra = await fetchSupplementaryCommonsImages(species.scientificName);
        const existingUrls = new Set(images.map((i) => i.url));
        cached = [...images, ...extra.filter((i) => !existingUrls.has(i.url))].slice(0, 4);
        runtimeGalleryCache.set(species.id, cached);
      }
      images = cached;
    }

    res.setHeader("Cache-Control", "public, max-age=120");
    res.json({
      plant: {
        ...species,
        images,
      },
    });
  });

  // Global World Flora Archive (~480,116+ GBIF documented species + ~292,857 illustrated iNaturalist taxa)
  router.get("/library/world/overview", (_req, res) => {
    res.setHeader("Cache-Control", "public, max-age=600");
    res.json(getWorldFloraOverview());
  });

  router.get("/library/world/plants", async (req, res) => {
    const scopeRaw = typeof req.query.scope === "string" ? req.query.scope : "illustrated";
    const scope =
      scopeRaw === "registry" || scopeRaw === "curated" ? scopeRaw : "illustrated";
    const division = typeof req.query.division === "string" ? req.query.division : "all";
    const trait = typeof req.query.trait === "string" ? req.query.trait : undefined;
    const q =
      typeof req.query.q === "string"
        ? req.query.q
        : typeof req.query.search === "string"
          ? req.query.search
          : "";
    const sortRaw = typeof req.query.sort === "string" ? req.query.sort : "featured";
    const sort: LibrarySortOption =
      sortRaw === "name" || sortRaw === "scientific" || sortRaw === "family" ? sortRaw : "featured";
    const page = Number(req.query.page ?? 1) || 1;
    const limit = Number(req.query.limit ?? 12) || 12;
    const favoritesOnly = req.query.favoritesOnly === "true" || req.query.favoritesOnly === "1";
    const favoriteIds =
      typeof req.query.favorites === "string"
        ? req.query.favorites
            .split(",")
            .map((v) => v.trim())
            .filter(Boolean)
        : [];

    try {
      const result = await queryWorldFlora({
        scope,
        division,
        q,
        trait,
        sort,
        page,
        limit,
        favoritesOnly,
        favoriteIds,
      });
      res.setHeader("Cache-Control", "public, max-age=120");
      res.json(result);
    } catch {
      res.status(502).json({
        error: {
          code: "WORLD_FLORA_UNAVAILABLE",
          message: "Global biodiversity archive is temporarily unreachable.",
        },
      });
    }
  });

  router.get("/library/world/species/:id", async (req, res) => {
    const id = req.params.id?.trim() ?? "";
    if (!isValidWorldSpeciesId(id)) {
      res.status(400).json({
        error: { code: "INVALID_SPECIES_ID", message: "Invalid botanical species identifier" },
      });
      return;
    }

    try {
      const detail = await getWorldSpeciesDetail(id);
      if (!detail) {
        res.status(404).json({
          error: { code: "NOT_FOUND", message: "World flora species not found" },
        });
        return;
      }
      res.setHeader("Cache-Control", "public, max-age=300");
      res.json({ species: detail });
    } catch {
      res.status(502).json({
        error: {
          code: "WORLD_FLORA_UNAVAILABLE",
          message: "Unable to retrieve species record from global biodiversity registries.",
        },
      });
    }
  });

  return router;
}

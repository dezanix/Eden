import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useNavigationType, useSearchParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  Camera,
  Database,
  Globe2,
  Heart,
  Image as ImageIcon,
  RefreshCw,
  Search,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import {
  BotanicalImageWithFallback,
  buildOptimizedImageUrl,
  preconnectBotanicalOrigins,
} from "../../components/collection/BotanicalImageWithFallback";
import { Pagination } from "../../components/collection/Pagination";
import {
  BOTANICAL_ENCYCLOPEDIA,
  queryBotanicalLibrary,
  type BotanicalSuggestion,
  type GlobalArchiveScope,
  type LibrarySortOption,
  type VisualImageAnalysisSummary,
  type VisualSearchMatch,
  type WorldFloraCatalogItem,
  type WorldFloraDivision,
} from "../../data/encyclopedia/index";
import { edenLibraryApi, type WorldFloraOverviewResponse } from "../../services/api";
import { useAppStore } from "../../store/useAppStore";
import {
  clearLibraryScrollPosition,
  consumeLibraryScrollRestorePending,
  readLibraryScrollPosition,
  saveLastLibraryUrl,
  saveLibraryScrollPosition,
} from "../../utils/libraryNavigation";

async function compressPlantPhotoToDataUrl(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please select an image file (JPG, PNG, or WebP).");
  }
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not decode the selected image."));
      el.src = objectUrl;
    });

    const maxSide = 480;
    const scale = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
    const width = Math.max(32, Math.round((img.width || maxSide) * scale));
    const height = Math.max(32, Math.round((img.height || maxSide) * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas image processing unavailable.");
    ctx.drawImage(img, 0, 0, width, height);
    return canvas.toDataURL("image/jpeg", 0.85);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

const PAGE_SIZE = 24;

interface BentoLayout {
  spanClass: string;
  mediaHeightClass: string;
  sizes: string;
  isFeaturedWide: boolean;
}

const BENTO_ROWS: Array<{ slots: number[]; heightClass: string }> = [
  { slots: [7, 5], heightClass: "h-56 sm:h-64" },
  { slots: [4, 4, 4], heightClass: "h-52 sm:h-56" },
  { slots: [5, 7], heightClass: "h-56 sm:h-64" },
  { slots: [4, 4, 4], heightClass: "h-52 sm:h-56" },
  { slots: [6, 6], heightClass: "h-56 sm:h-60" },
];

const LG_SPAN_CLASS: Record<number, string> = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  12: "lg:col-span-12",
};

function getBentoCardLayout(idx: number, totalOnPage: number): BentoLayout {
  const posInCycle = idx % 12;
  const cycleStart = idx - posInCycle;
  const remainingInCycle = Math.min(12, Math.max(1, totalOnPage - cycleStart));

  const isOddLastTablet = totalOnPage % 2 === 1 && idx === totalOnPage - 1;
  const smSpan = isOddLastTablet ? "sm:col-span-2" : "sm:col-span-1";

  let cursor = 0;
  for (const row of BENTO_ROWS) {
    const rowLen = row.slots.length;
    if (posInCycle < cursor + rowLen) {
      const slotIdx = posInCycle - cursor;
      const availableInRow = Math.min(rowLen, Math.max(1, remainingInCycle - cursor));
      let lgCols = row.slots[slotIdx];
      let heightClass = row.heightClass;

      if (availableInRow === 1) {
        lgCols = 12;
        heightClass = "h-60 sm:h-72";
      } else if (availableInRow === 2 && rowLen === 3) {
        lgCols = 6;
        heightClass = "h-56 sm:h-64";
      }

      const isFeaturedWide = lgCols >= 7;
      return {
        spanClass: `${smSpan} ${LG_SPAN_CLASS[lgCols] ?? "lg:col-span-4"}`,
        mediaHeightClass: heightClass,
        sizes:
          lgCols >= 7
            ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 58vw"
            : lgCols === 6
              ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 34vw",
        isFeaturedWide,
      };
    }
    cursor += rowLen;
  }

  return {
    spanClass: `${smSpan} lg:col-span-4`,
    mediaHeightClass: "h-52 sm:h-56",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 34vw",
    isFeaturedWide: false,
  };
}

const DEFAULT_ILLUSTRATED_DIVISIONS: WorldFloraDivision[] = [
  { id: "all", label: "All Illustrated Flora", scientificGroup: "Plantae & Algae", count: 292857 },
  { id: "angiosperms", label: "Flowering Plants", scientificGroup: "Angiospermae", count: 259773 },
  { id: "ferns", label: "Ferns & Allies", scientificGroup: "Polypodiopsida", count: 8819 },
  { id: "conifers", label: "Conifers & Gymnosperms", scientificGroup: "Pinopsida", count: 699 },
  { id: "mosses", label: "Mosses & Bryophytes", scientificGroup: "Bryophyta", count: 5374 },
  { id: "algae", label: "Kelp & Algae", scientificGroup: "Chromista & Algae", count: 7791 },
];

const DEFAULT_REGISTRY_DIVISIONS: WorldFloraDivision[] = [
  { id: "all", label: "All Documented Flora", scientificGroup: "Plantae + Ochrophyta", count: 480116 },
  { id: "dicots", label: "Flowering Dicots", scientificGroup: "Magnoliopsida", count: 298898 },
  { id: "monocots", label: "Flowering Monocots", scientificGroup: "Liliopsida", count: 92798 },
  { id: "ferns", label: "Ferns & Allies", scientificGroup: "Polypodiopsida", count: 14537 },
  { id: "gymnosperms", label: "Conifers & Gymnosperms", scientificGroup: "Pinopsida", count: 2233 },
  { id: "mosses", label: "Mosses", scientificGroup: "Bryophyta", count: 12876 },
  { id: "liverworts", label: "Liverworts", scientificGroup: "Marchantiophyta", count: 7816 },
  { id: "green-algae", label: "Green Algae", scientificGroup: "Chlorophyta", count: 3505 },
  { id: "red-algae", label: "Red Algae", scientificGroup: "Rhodophyta", count: 4342 },
  { id: "brown-algae", label: "Brown & Golden Algae", scientificGroup: "Ochrophyta", count: 33274 },
];

interface CachedWorldPageState {
  key: string;
  items: WorldFloraCatalogItem[];
  total: number;
  browsableTotal: number;
  page: number;
  totalPages: number;
  browsableTotalPages: number;
  notice?: string;
}

const WORLD_PAGE_CACHE = new Map<string, CachedWorldPageState>();
let cachedWorldOverview: WorldFloraOverviewResponse | null = null;

function writeWorldPageCache(key: string, value: CachedWorldPageState) {
  if (WORLD_PAGE_CACHE.has(key)) WORLD_PAGE_CACHE.delete(key);
  WORLD_PAGE_CACHE.set(key, value);
  if (WORLD_PAGE_CACHE.size > 40) {
    const oldest = WORLD_PAGE_CACHE.keys().next().value;
    if (oldest !== undefined) WORLD_PAGE_CACHE.delete(oldest);
  }
}

function parseValidScope(raw: string | null): GlobalArchiveScope {
  if (raw === "registry" || raw === "illustrated") return raw;
  return "illustrated";
}

function parseValidSort(raw: string | null): LibrarySortOption {
  if (raw === "name" || raw === "scientific" || raw === "family") return raw;
  return "featured";
}

function parseValidDivision(
  raw: string | null,
  scope: GlobalArchiveScope,
  illustratedDivs: WorldFloraDivision[],
  registryDivs: WorldFloraDivision[],
): string {
  const list = scope === "registry" ? registryDivs : illustratedDivs;
  if (raw && list.some((d) => d.id === raw)) return raw;
  return "all";
}

function mapCuratedToCatalogItem(sp: (typeof BOTANICAL_ENCYCLOPEDIA)[number]): WorldFloraCatalogItem {
  return {
    id: sp.id,
    sourceArchive: "curated",
    curatedId: sp.id,
    commonName: sp.commonName,
    scientificName: sp.scientificName,
    division: sp.category,
    family: sp.taxonomy.family,
    genus: sp.taxonomy.genus,
    order: sp.taxonomy.order,
    phylum: "Tracheophyta",
    description: sp.description,
    nativeSummary: sp.origin.nativeRegions.join(", "),
    image: sp.images[0],
    linkedGardenSpeciesId: sp.linkedGardenSpeciesId,
    toxicitySeverity: sp.toxicity.severity,
  };
}

export default function Collection() {
  const navigate = useNavigate();
  const location = useLocation();
  const navigationType = useNavigationType();
  const [searchParams, setSearchParams] = useSearchParams();
  const shouldReduceMotion = useReducedMotion();

  const [overview, setOverview] = useState<WorldFloraOverviewResponse | null>(cachedWorldOverview);
  const illustratedDivisions = overview?.scopes?.illustrated?.divisions ?? DEFAULT_ILLUSTRATED_DIVISIONS;
  const registryDivisions = overview?.scopes?.registry?.divisions ?? DEFAULT_REGISTRY_DIVISIONS;

  const scope = parseValidScope(searchParams.get("scope"));
  const urlQuery = (searchParams.get("q") ?? "").trim();
  const trait = (searchParams.get("trait") ?? "all").trim() || "all";
  const rawDivision = searchParams.get("division") ?? searchParams.get("category");
  const division = parseValidDivision(rawDivision, scope, illustratedDivisions, registryDivisions);
  const sort = parseValidSort(searchParams.get("sort"));
  const favoritesOnly = searchParams.get("fav") === "1";
  const page = Math.max(1, Number.parseInt(searchParams.get("page") ?? "1", 10) || 1);

  const [searchInput, setSearchInput] = useState(urlQuery);
  const [searchFocused, setSearchFocused] = useState(false);
  const [suggestions, setSuggestions] = useState<BotanicalSuggestion[]>([]);
  const [visualSearching, setVisualSearching] = useState(false);
  const [visualStage, setVisualStage] = useState<string>("Preparing specimen photo…");
  const [visualPreviewUrl, setVisualPreviewUrl] = useState<string | null>(null);
  const [lastPhotoDataUrl, setLastPhotoDataUrl] = useState<string | null>(null);
  const [visualAnalysis, setVisualAnalysis] = useState<VisualImageAnalysisSummary | null>(null);
  const [visualMatches, setVisualMatches] = useState<VisualSearchMatch[] | null>(null);
  const [visualError, setVisualError] = useState<string | null>(null);
  const [isDraggingPhoto, setIsDraggingPhoto] = useState(false);

  const catalogTopRef = useRef<HTMLDivElement | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const searchBoxRef = useRef<HTMLFormElement | null>(null);

  const pendingRestoreYRef = useRef<number | null>(null);
  const hasCheckedRestoreRef = useRef(false);
  if (!hasCheckedRestoreRef.current) {
    hasCheckedRestoreRef.current = true;
    const isReturning = navigationType === "POP" || consumeLibraryScrollRestorePending();
    if (isReturning) {
      pendingRestoreYRef.current = readLibraryScrollPosition(location.search);
    }
  }
  const [skipEntranceAnimation] = useState(() => pendingRestoreYRef.current !== null);

  useEffect(() => {
    setSearchInput(urlQuery);
  }, [urlQuery]);

  const favorites = useAppStore((s) => s.favorites);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const showToast = useAppStore((s) => s.showToast);

  const updateParams = useCallback(
    (
      patch: {
        scope?: GlobalArchiveScope;
        division?: string;
        trait?: string;
        q?: string;
        sort?: LibrarySortOption;
        fav?: boolean;
        page?: number;
      },
      options?: { replace?: boolean; resetScroll?: boolean },
    ) => {
      if (options?.resetScroll) {
        pendingRestoreYRef.current = null;
        clearLibraryScrollPosition();
      }
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete("category");
          const nextScope = patch.scope ?? parseValidScope(next.get("scope"));
          const nextQ = patch.q !== undefined ? patch.q.trim() : (next.get("q") ?? "").trim();
          const nextTrait = patch.trait !== undefined ? patch.trait : (next.get("trait") ?? "all");
          const nextDiv =
            patch.division !== undefined
              ? patch.division
              : parseValidDivision(next.get("division"), nextScope, illustratedDivisions, registryDivisions);
          const nextSort = patch.sort !== undefined ? patch.sort : parseValidSort(next.get("sort"));
          const nextFav = patch.fav !== undefined ? patch.fav : next.get("fav") === "1";
          const nextPage = patch.page !== undefined ? patch.page : Math.max(1, Number(next.get("page") ?? 1) || 1);

          if (nextScope !== "illustrated") next.set("scope", nextScope);
          else next.delete("scope");

          if (nextQ) next.set("q", nextQ);
          else next.delete("q");

          if (nextTrait && nextTrait !== "all") next.set("trait", nextTrait);
          else next.delete("trait");

          if (nextScope === "curated") {
            if (nextDiv && nextDiv !== "All Plants") next.set("division", nextDiv);
            else next.delete("division");
          } else {
            if (nextDiv && nextDiv !== "all") next.set("division", nextDiv);
            else next.delete("division");
          }

          if (nextSort && nextSort !== "featured") next.set("sort", nextSort);
          else next.delete("sort");

          if (nextFav) next.set("fav", "1");
          else next.delete("fav");

          if (nextPage > 1) next.set("page", String(nextPage));
          else next.delete("page");

          return next;
        },
        { replace: options?.replace ?? false },
      );
    },
    [setSearchParams, illustratedDivisions, registryDivisions],
  );

  // Debounce search input -> URL search params
  useEffect(() => {
    const trimmed = searchInput.trim();
    if (trimmed === urlQuery) return;
    const id = window.setTimeout(() => {
      updateParams({ q: trimmed, page: 1 }, { replace: true, resetScroll: true });
    }, 240);
    return () => window.clearTimeout(id);
  }, [searchInput, urlQuery, updateParams]);

  // Live autocomplete suggestions when typing
  useEffect(() => {
    const q = searchInput.trim();
    if (q.length < 2) {
      setSuggestions([]);
      return;
    }
    let active = true;
    const timer = window.setTimeout(() => {
      edenLibraryApi
        .suggestPlants(q, 7)
        .then((res) => {
          if (active) setSuggestions(res.suggestions ?? []);
        })
        .catch(() => {
          if (active) {
            const local = queryBotanicalLibrary({ q, limit: 6 }).items.map((sp) => ({
              id: sp.id,
              commonName: sp.commonName,
              scientificName: sp.scientificName,
              family: sp.taxonomy.family,
              division: sp.category,
              sourceArchive: "curated" as const,
              thumbUrl: sp.images[0]?.thumbUrl || sp.images[0]?.url,
            }));
            setSuggestions(local);
          }
        });
    }, 170);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [searchInput]);

  // Close autocomplete dropdown on outside click
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  useEffect(() => {
    preconnectBotanicalOrigins();
    if (cachedWorldOverview) return;
    let active = true;
    edenLibraryApi
      .getWorldOverview()
      .then((res) => {
        if (
          active &&
          res?.scopes?.illustrated?.divisions &&
          res?.scopes?.registry?.divisions
        ) {
          cachedWorldOverview = res;
          setOverview(res);
        }
      })
      .catch(() => {
        // Fallback silently to default division metrics
      });
    return () => {
      active = false;
    };
  }, []);

  const queryKey = `${scope}|${division}|${trait}|${urlQuery}|${sort}|${page}|${favoritesOnly ? favorites.join(",") : ""}`;

  const [worldState, setWorldState] = useState<CachedWorldPageState | null>(
    () => WORLD_PAGE_CACHE.get(queryKey) ?? null,
  );
  const [isFetchingPage, setIsFetchingPage] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    // Bookmarks view across mixed curated & global flora IDs
    if (favoritesOnly) {
      const curatedFavs = favorites
        .map((id) => BOTANICAL_ENCYCLOPEDIA.find((s) => s.id === id))
        .filter((s): s is (typeof BOTANICAL_ENCYCLOPEDIA)[number] => Boolean(s))
        .map(mapCuratedToCatalogItem);
      const externalFavIds = favorites.filter((id) => id.startsWith("inat-") || id.startsWith("gbif-"));

      if (externalFavIds.length === 0) {
        const filtered = urlQuery
          ? curatedFavs.filter((item) =>
              `${item.commonName} ${item.scientificName} ${item.family}`.toLowerCase().includes(urlQuery.toLowerCase()),
            )
          : curatedFavs;
        const start = (page - 1) * PAGE_SIZE;
        const sliced = filtered.slice(start, start + PAGE_SIZE);
        const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        setWorldState({
          key: queryKey,
          items: sliced,
          total: filtered.length,
          browsableTotal: filtered.length,
          page: Math.min(page, totalPgs),
          totalPages: totalPgs,
          browsableTotalPages: totalPgs,
        });
        setIsFetchingPage(false);
        setFetchError(null);
        return;
      }

      setIsFetchingPage(true);
      Promise.all(
        externalFavIds.slice(0, 24).map((id) =>
          edenLibraryApi
            .getWorldSpeciesById(id)
            .then(
              (res): WorldFloraCatalogItem => ({
                id: res.species.id,
                sourceArchive: res.species.sourceArchive,
                curatedId: res.species.curatedSpecies?.id,
                commonName: res.species.commonName,
                scientificName: res.species.scientificName,
                division: res.species.division,
                family: res.species.taxonomy.family,
                genus: res.species.taxonomy.genus,
                order: res.species.taxonomy.order,
                phylum: res.species.taxonomy.phylum,
                description: res.species.description,
                image: res.species.images[0],
                observationsCount: res.species.observationsCount,
              }),
            )
            .catch(() => null),
        ),
      ).then((resolved) => {
        if (!active) return;
        const validWorld = resolved.filter((x): x is WorldFloraCatalogItem => Boolean(x));
        const combined = [...curatedFavs, ...validWorld];
        const filtered = urlQuery
          ? combined.filter((item) =>
              `${item.commonName} ${item.scientificName} ${item.family}`.toLowerCase().includes(urlQuery.toLowerCase()),
            )
          : combined;
        const start = (page - 1) * PAGE_SIZE;
        const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        setWorldState({
          key: queryKey,
          items: filtered.slice(start, start + PAGE_SIZE),
          total: filtered.length,
          browsableTotal: filtered.length,
          page: Math.min(page, totalPgs),
          totalPages: totalPgs,
          browsableTotalPages: totalPgs,
        });
        setIsFetchingPage(false);
        setFetchError(null);
      });

      return () => {
        active = false;
      };
    }

    const cachedPage = WORLD_PAGE_CACHE.get(queryKey);
    if (cachedPage) {
      setWorldState(cachedPage);
      setIsFetchingPage(false);
      setFetchError(null);
      return;
    }

    setIsFetchingPage(true);
    setFetchError(null);

    edenLibraryApi
      .getWorldPlants({
        scope,
        division,
        trait: trait !== "all" ? trait : undefined,
        q: urlQuery,
        sort,
        page,
        limit: PAGE_SIZE,
      })
      .then((res) => {
        if (!active) return;
        if (!res || !Array.isArray(res.items)) {
          throw new Error("Invalid archive response");
        }
        const nextState: CachedWorldPageState = {
          key: queryKey,
          items: res.items,
          total: res.total,
          browsableTotal: res.browsableTotal,
          page: res.page,
          totalPages: res.totalPages,
          browsableTotalPages: res.browsableTotalPages,
          notice: res.notice,
        };
        if (!res.notice) {
          writeWorldPageCache(queryKey, nextState);
        }
        setWorldState(nextState);
        setIsFetchingPage(false);
      })
      .catch(() => {
        if (!active) return;
        const local = queryBotanicalLibrary({
          q: urlQuery,
          trait: trait !== "all" ? trait : undefined,
          sort,
          page,
          limit: PAGE_SIZE,
        });
        setWorldState({
          key: queryKey,
          items: local.items.map(mapCuratedToCatalogItem),
          total: local.total,
          browsableTotal: local.total,
          page: local.page,
          totalPages: local.totalPages,
          browsableTotalPages: local.totalPages,
          notice:
            "Showing curated local flora monographs — the live 480,000+ species registry and AI photo search require deploying the Node.js backend.",
        });
        setIsFetchingPage(false);
        setFetchError(null);
      });

    return () => {
      active = false;
    };
  }, [queryKey, scope, division, trait, urlQuery, sort, page, favoritesOnly, favorites]);

  const activeWorld = worldState?.key === queryKey ? worldState : (WORLD_PAGE_CACHE.get(queryKey) ?? null);
  const items = activeWorld?.items ?? [];
  const totalMatching = activeWorld?.total ?? 0;
  const browsableTotalPages = activeWorld?.browsableTotalPages ?? 1;
  const currentPage = activeWorld?.page ?? page;
  const notice = activeWorld?.notice;

  // Save current library URL so PlantDetail Back navigates to exact query/page/scope
  useEffect(() => {
    saveLastLibraryUrl(location.pathname, location.search);
  }, [location.pathname, location.search]);

  // Continuously save scroll position while browsing
  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (pendingRestoreYRef.current !== null) return;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        saveLibraryScrollPosition(location.search, window.scrollY);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [location.search]);

  // Restore exact scroll position once items render into the DOM
  useLayoutEffect(() => {
    const targetY = pendingRestoreYRef.current;
    if (targetY === null || items.length === 0) return;

    let cancelled = false;
    let rafId = 0;
    let observer: ResizeObserver | null = null;

    const cancelOnUserScroll = () => {
      cancelled = true;
      pendingRestoreYRef.current = null;
      cleanup();
    };

    const tryRestore = () => {
      if (cancelled) return;
      const maxScrollable = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (maxScrollable >= targetY || document.documentElement.scrollHeight >= targetY) {
        window.scrollTo({ top: targetY, behavior: "instant" });
      }
      if (Math.abs(window.scrollY - targetY) <= 4 && maxScrollable >= targetY) {
        pendingRestoreYRef.current = null;
        cleanup();
      }
    };

    const cleanup = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("wheel", cancelOnUserScroll);
      window.removeEventListener("touchstart", cancelOnUserScroll);
      window.removeEventListener("keydown", cancelOnUserScroll);
    };

    window.addEventListener("wheel", cancelOnUserScroll, { passive: true, once: true });
    window.addEventListener("touchstart", cancelOnUserScroll, { passive: true, once: true });
    window.addEventListener("keydown", cancelOnUserScroll, { once: true });

    observer = new ResizeObserver(() => {
      tryRestore();
    });
    observer.observe(document.documentElement);

    tryRestore();
    rafId = window.requestAnimationFrame(() => {
      tryRestore();
      if (pendingRestoreYRef.current !== null && Math.abs(window.scrollY - targetY) <= 4) {
        pendingRestoreYRef.current = null;
        cleanup();
      }
    });

    return cleanup;
  }, [items.length]);

  const handleSelectScope = (nextScope: GlobalArchiveScope) => {
    setVisualMatches(null);
    setVisualPreviewUrl(null);
    setVisualAnalysis(null);
    if (nextScope === scope && !favoritesOnly && trait === "all") return;
    updateParams(
      {
        scope: nextScope,
        division: nextScope === "curated" ? "All Plants" : "all",
        trait: "all",
        fav: false,
        page: 1,
      },
      { resetScroll: true },
    );
  };

  const handleSelectDivision = (nextDiv: string) => {
    setVisualMatches(null);
    updateParams({ division: nextDiv, fav: false, page: 1 }, { resetScroll: true });
  };

  const runVisualSearchFromDataUrl = async (dataUrl: string) => {
    setVisualSearching(true);
    setVisualError(null);
    setVisualMatches(null);
    setVisualAnalysis(null);
    setVisualPreviewUrl(dataUrl);
    setLastPhotoDataUrl(dataUrl);
    setVisualStage("Normalizing image & loading CLIP Vision AI…");
    const stageTimer = window.setTimeout(() => {
      setVisualStage("Comparing floral & foliar embeddings against botanical archive…");
    }, 650);
    try {
      const res = await edenLibraryApi.searchByImage(dataUrl);
      setVisualAnalysis(res.analysis);
      setVisualMatches(res.matches);
      if (res.analysis.isBotanicalMatch === false || res.matches.length === 0) {
        showToast("No confident plant match detected for this image.", "info");
      } else {
        showToast(`Matched ${res.matches.length} visually similar botanical species.`, "success");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not match plant photo.";
      setVisualError(msg);
      showToast(msg, "error");
    } finally {
      window.clearTimeout(stageTimer);
      setVisualSearching(false);
    }
  };

  const handlePhotoFile = async (file: File) => {
    setSearchFocused(false);
    setVisualError(null);
    setVisualSearching(true);
    setVisualStage("Preparing & optimizing specimen photograph…");
    try {
      const dataUrl = await compressPlantPhotoToDataUrl(file);
      await runVisualSearchFromDataUrl(dataUrl);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not decode the selected image.";
      setVisualError(msg);
      setVisualSearching(false);
      showToast(msg, "error");
    }
  };

  const clearVisualSearch = () => {
    setVisualMatches(null);
    setVisualPreviewUrl(null);
    setLastPhotoDataUrl(null);
    setVisualAnalysis(null);
    setVisualError(null);
    if (photoInputRef.current) photoInputRef.current.value = "";
  };

  const handleToggleFavoritesOnly = () => {
    setVisualMatches(null);
    updateParams({ fav: !favoritesOnly, page: 1 }, { resetScroll: true });
  };

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(browsableTotalPages, nextPage));
    if (clamped === currentPage) return;
    updateParams({ page: clamped }, { resetScroll: true });
    window.requestAnimationFrame(() => {
      catalogTopRef.current?.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  const handleOpenPlant = (plantId: string) => {
    const libraryUrl = `${location.pathname}${location.search}`;
    saveLastLibraryUrl(location.pathname, location.search);
    saveLibraryScrollPosition(location.search, window.scrollY);
    navigate(`/collection/${plantId}`, {
      state: { fromLibrary: libraryUrl },
    });
  };

  const handleToggleFavorite = (plantId: string, commonName: string) => {
    const alreadySaved = favorites.includes(plantId);
    toggleFavorite(plantId);
    showToast(
      alreadySaved ? `Removed ${commonName} from bookmarks` : `Saved ${commonName} to bookmarks`,
      "info",
    );
  };

  const resetFilters = () => {
    setSearchInput("");
    setSuggestions([]);
    clearVisualSearch();
    updateParams(
      {
        division: "all",
        trait: "all",
        q: "",
        sort: "featured",
        fav: false,
        page: 1,
      },
      { resetScroll: true },
    );
  };

  const startIndex = totalMatching > 0 ? (currentPage - 1) * PAGE_SIZE + 1 : 0;
  const endIndex = Math.min(totalMatching, (currentPage - 1) * PAGE_SIZE + items.length);
  const totalDocumented = overview?.totalDocumentedSpecies ?? 480116;
  const totalIllustrated = overview?.totalIllustratedSpecies ?? 292857;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-forest-950 px-5 pb-32 pt-28 md:px-8 md:pt-32">
      {/* Subtle botanical ambience */}
      {!shouldReduceMotion ? (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden opacity-45">
          <div className="absolute -top-24 right-[12%] h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl animate-float" />
          <div className="absolute bottom-[18%] -left-16 h-80 w-80 rounded-full bg-gold/10 blur-3xl animate-fog" />
        </div>
      ) : null}

      <div className="relative mx-auto max-w-7xl">
        {/* Editorial Hero */}
        <motion.header
          initial={shouldReduceMotion || skipEntranceAnimation ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <p className="eyebrow text-emerald-200/75">The Global Botanical Encyclopedia</p>
          <h1 className="mt-3 font-display text-4xl tracking-tight text-forest-50 sm:text-5xl md:text-6xl">
            Botanical Library
          </h1>
          <p className="mt-4 max-w-2xl font-serif text-xl leading-relaxed text-forest-100/75 md:text-2xl">
            Explore Earth’s documented flora—from flowering angiosperms, conifers, ferns, and mosses to marine and freshwater algae.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs tracking-[0.14em] uppercase text-forest-200/65 tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <Globe2 className="h-3.5 w-3.5 text-emerald-300/80" />
              {totalDocumented.toLocaleString()}+ Accepted Species (GBIF)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ImageIcon className="h-3.5 w-3.5 text-emerald-300/80" />
              {totalIllustrated.toLocaleString()}+ Illustrated Flora
            </span>
          </div>
        </motion.header>

        {/* Glassmorphism Search, Archive Scope & Filter Bar */}
        <motion.section
          ref={catalogTopRef}
          initial={shouldReduceMotion || skipEntranceAnimation ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          aria-label="Search and filter botanical library"
          className="glass-dark mt-9 scroll-mt-24 rounded-3xl p-4 md:p-5"
        >
          {/* 2 Archive Mode Tabs */}
          <div className="mb-4 grid gap-2 sm:grid-cols-2" role="tablist" aria-label="Botanical archive source">
            <button
              type="button"
              role="tab"
              aria-selected={scope === "illustrated" && !favoritesOnly}
              onClick={() => handleSelectScope("illustrated")}
              className={`flex items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left transition ${
                scope === "illustrated" && !favoritesOnly
                  ? "border-emerald-300/55 bg-emerald-400/15 text-forest-50"
                  : "border-white/10 bg-black/20 text-forest-100/75 hover:border-white/25 hover:text-forest-50"
              }`}
            >
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase">
                  <ImageIcon className="h-3.5 w-3.5 text-emerald-300" />
                  Illustrated World Flora
                </p>
                <p className="mt-0.5 text-[11px] text-forest-200/65 tabular-nums">
                  {totalIllustrated.toLocaleString()}+ photographed taxa · Full monographs
                </p>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={scope === "registry" && !favoritesOnly}
              onClick={() => handleSelectScope("registry")}
              className={`flex items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left transition ${
                scope === "registry" && !favoritesOnly
                  ? "border-emerald-300/55 bg-emerald-400/15 text-forest-50"
                  : "border-white/10 bg-black/20 text-forest-100/75 hover:border-white/25 hover:text-forest-50"
              }`}
            >
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase">
                  <Database className="h-3.5 w-3.5 text-emerald-300" />
                  Complete Scientific Registry
                </p>
                <p className="mt-0.5 text-[11px] text-forest-200/65 tabular-nums">
                  {totalDocumented.toLocaleString()} GBIF accepted species · Full monographs
                </p>
              </div>
            </button>
          </div>

          {/* Redesigned Botanical Search Bar (Enter-to-Search) + Search by Photo + Trait Filters */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDraggingPhoto(true);
            }}
            onDragLeave={() => setIsDraggingPhoto(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDraggingPhoto(false);
              const file = e.dataTransfer.files?.[0];
              if (file) void handlePhotoFile(file);
            }}
            className={`rounded-2xl transition ${
              isDraggingPhoto ? "ring-2 ring-emerald-300/65 bg-emerald-500/10" : ""
            }`}
          >
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <form
                ref={searchBoxRef}
                onSubmit={(e) => {
                  e.preventDefault();
                  setSearchFocused(false);
                  setVisualMatches(null);
                  updateParams({ q: searchInput.trim(), page: 1 }, { resetScroll: true });
                }}
                className="relative flex-1"
              >
                <div className="flex items-center gap-2 rounded-2xl border border-emerald-300/25 bg-gradient-to-r from-forest-950/90 via-black/45 to-forest-950/85 p-1.5 pl-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition focus-within:border-emerald-300/65 focus-within:ring-2 focus-within:ring-emerald-400/20">
                  <Search className="h-4 w-4 shrink-0 text-emerald-300/80" />
                  <input
                    type="text"
                    inputMode="search"
                    value={searchInput}
                    onFocus={() => setSearchFocused(true)}
                    onChange={(e) => {
                      setSearchInput(e.target.value);
                      setSearchFocused(true);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") {
                        setSearchFocused(false);
                      }
                    }}
                    onPaste={(e) => {
                      const pasteItems = Array.from(e.clipboardData?.items ?? []);
                      const imgItem = pasteItems.find((it) => it.type.startsWith("image/"));
                      if (imgItem) {
                        const file = imgItem.getAsFile();
                        if (file) {
                          e.preventDefault();
                          void handlePhotoFile(file);
                        }
                      }
                    }}
                    placeholder="Search plant name (e.g. Rose, Mango, Orchid, Oak) or Latin genus — press Enter…"
                    aria-label="Search botanical library"
                    className="w-full min-w-0 bg-transparent py-1.5 text-sm text-forest-50 placeholder:text-forest-100/45 focus:outline-none"
                  />

                  {searchInput ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchInput("");
                        setSuggestions([]);
                        updateParams({ q: "", page: 1 }, { replace: true, resetScroll: true });
                      }}
                      aria-label="Clear search"
                      className="rounded-full p-1.5 text-forest-100/60 transition hover:bg-white/10 hover:text-forest-50"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  ) : null}

                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void handlePhotoFile(file);
                    }}
                    className="hidden"
                    aria-label="Upload a plant image for visual search"
                  />
                  <button
                    type="button"
                    disabled={visualSearching}
                    onClick={() => photoInputRef.current?.click()}
                    title="Upload or drag & drop a plant photo to match its real visual species"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-forest-100 transition hover:border-emerald-300/50 hover:bg-emerald-500/15 disabled:opacity-60"
                  >
                    {visualSearching ? (
                      <RefreshCw className="h-3.5 w-3.5 animate-spin text-emerald-300" />
                    ) : (
                      <Camera className="h-3.5 w-3.5 text-emerald-300" />
                    )}
                    <span className="hidden sm:inline">Search by Photo</span>
                  </button>

                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-emerald-300/45 bg-emerald-600/80 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-sm transition hover:bg-emerald-500"
                  >
                    <Search className="h-3.5 w-3.5" />
                    <span>Search</span>
                  </button>
                </div>

                {/* Live Botanical Autocomplete Suggestions */}
                {searchFocused && suggestions.length > 0 && searchInput.trim().length >= 2 ? (
                  <div className="glass-dark absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-2xl border border-emerald-300/25 shadow-2xl">
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[10px] tracking-widest uppercase text-emerald-200/75">
                      <span>Instant Botanical Matches</span>
                      <span>English & Binomial · Press Enter for all results</span>
                    </div>
                    <ul className="max-h-72 overflow-y-auto divide-y divide-white/5">
                      {suggestions.map((sug) => (
                        <li key={sug.id}>
                          <button
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              setSearchFocused(false);
                              handleOpenPlant(sug.id);
                            }}
                            className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition hover:bg-emerald-500/15"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              {sug.thumbUrl ? (
                                <img
                                  src={buildOptimizedImageUrl(sug.thumbUrl, 360)}
                                  alt={sug.commonName}
                                  referrerPolicy="no-referrer"
                                  onError={(e) => {
                                    if (sug.thumbUrl && e.currentTarget.src !== sug.thumbUrl) {
                                      e.currentTarget.src = sug.thumbUrl;
                                    }
                                  }}
                                  className="h-9 w-9 shrink-0 rounded-lg object-cover bg-forest-900"
                                />
                              ) : (
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-950 text-emerald-300/60">
                                  <BookOpen className="h-4 w-4" />
                                </div>
                              )}
                              <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-forest-50">
                                  {sug.commonName}
                                </p>
                                <p className="truncate font-serif text-xs italic text-emerald-200/75">
                                  {sug.scientificName} · {sug.family}
                                </p>
                              </div>
                            </div>
                            <span className="shrink-0 text-[10px] tracking-wider uppercase text-forest-200/55">
                              {sug.division}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </form>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleToggleFavoritesOnly}
                  className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-2xl border px-4 py-3 text-sm transition ${
                    favoritesOnly
                      ? "border-gold/55 bg-gold/15 text-gold"
                      : "border-emerald-300/15 bg-black/20 text-forest-100 hover:bg-white/5"
                  }`}
                >
                  <Heart className={`h-4 w-4 ${favoritesOnly ? "fill-current" : ""}`} />
                  Bookmarked ({favorites.length})
                </button>
              </div>
            </div>

          </div>

          {/* Dynamic Division / Category Tabs — Wrap cleanly onto lines below when screen narrows */}
          {!favoritesOnly && !visualMatches && !visualSearching ? (
            <div className="mt-3.5 flex flex-wrap gap-2 border-t border-emerald-300/15 pt-3.5">
              {(scope === "registry" ? registryDivisions : illustratedDivisions).map((div) => {
                const active = division === div.id;
                return (
                  <button
                    key={div.id}
                    type="button"
                    onClick={() => handleSelectDivision(div.id)}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-medium tracking-wide transition ${
                      active
                        ? "border-emerald-300/50 bg-emerald-400/15 text-forest-50"
                        : "border-white/10 bg-black/15 text-forest-100/70 hover:border-emerald-300/30 hover:text-forest-50"
                    }`}
                  >
                    <span>{div.label}</span>
                    <span className="tabular-nums opacity-60">{div.count.toLocaleString()}</span>
                  </button>
                );
              })}
            </div>
          ) : null}
        </motion.section>

        {/* Visual Similarity Search Active Processing / Preview / Error / Results Mode */}
        {visualSearching || visualError || visualMatches ? (
          <section className="mt-7 space-y-6">
            <div className="glass-dark flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-emerald-300/25 p-5">
              <div className="flex flex-wrap items-center gap-4">
                {visualPreviewUrl ? (
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-forest-900">
                    <img
                      src={visualPreviewUrl}
                      alt="Uploaded query plant specimen"
                      className="h-full w-full object-cover"
                    />
                    {visualSearching ? (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/45 backdrop-blur-[2px]">
                        <RefreshCw className="h-5 w-5 animate-spin text-emerald-300" />
                      </div>
                    ) : null}
                  </div>
                ) : null}
                <div>
                  <p className="eyebrow text-[10px] text-emerald-300">
                    {visualSearching
                      ? "AI Vision Processing"
                      : visualError
                        ? "Visual Search Error"
                        : visualAnalysis?.isBotanicalMatch === false
                          ? "Low Botanical Confidence"
                          : "AI Visual Botanical Match"}
                  </p>
                  <h2 className="mt-1 font-display text-2xl text-forest-50">
                    {visualSearching
                      ? visualStage
                      : visualError
                        ? "Could not analyze this photograph"
                        : visualMatches && visualMatches.length > 0
                          ? `${visualMatches.length} Visually Similar Plant Species`
                          : "No confident botanical matches found"}
                  </h2>
                  {visualError ? (
                    <p className="mt-1.5 text-xs text-rose-300/90">{visualError}</p>
                  ) : visualSearching ? (
                    <div className="mt-2.5 h-1.5 w-60 max-w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-emerald-400 to-gold" />
                    </div>
                  ) : visualAnalysis ? (
                    <div className="mt-2 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs text-forest-100/75">
                        {visualAnalysis.detectedForm ? (
                          <>
                            <span className="text-emerald-200/90">Structure: {visualAnalysis.detectedForm}</span>
                            <span className="text-white/25">·</span>
                          </>
                        ) : null}
                        <span>Tone: {visualAnalysis.dominantColorLabel}</span>
                        <span className="text-white/25">·</span>
                        <span>Foliage {visualAnalysis.foliageRatio}%</span>
                        <span className="text-white/25">·</span>
                        <div className="inline-flex items-center gap-1">
                          {visualAnalysis.paletteHex.map((hex) => (
                            <span
                              key={hex}
                              title={hex}
                              className="h-3.5 w-3.5 rounded-full border border-white/25"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                      </div>
                      {visualAnalysis.visualAssessment ? (
                        <p
                          className={`text-xs ${
                            visualAnalysis.isBotanicalMatch === false
                              ? "text-amber-300/90"
                              : "text-emerald-200/80"
                          }`}
                        >
                          {visualAnalysis.visualAssessment}
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {lastPhotoDataUrl && !visualSearching ? (
                  <button
                    type="button"
                    onClick={() => void runVisualSearchFromDataUrl(lastPhotoDataUrl)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-forest-100 transition hover:border-emerald-300/45 hover:bg-emerald-500/15"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Retry
                  </button>
                ) : null}
                <button
                  type="button"
                  disabled={visualSearching}
                  onClick={() => photoInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/35 bg-emerald-500/15 px-4 py-2 text-xs font-medium text-emerald-100 transition hover:bg-emerald-500/25 disabled:opacity-50"
                >
                  <Upload className="h-3.5 w-3.5" /> Try Another Photo
                </button>
                <button
                  type="button"
                  onClick={clearVisualSearch}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-forest-100 transition hover:bg-white/10"
                >
                  <X className="h-3.5 w-3.5" /> Remove Photo
                </button>
              </div>
            </div>

            {visualSearching ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
                {Array.from({ length: 5 }).map((_, idx) => {
                  const bento = getBentoCardLayout(idx, 5);
                  return (
                    <div
                      key={`visual-skel-${idx}`}
                      className={`glass flex flex-col overflow-hidden rounded-[1.75rem] ${bento.spanClass}`}
                    >
                      <div className={`w-full animate-pulse bg-forest-900/90 ${bento.mediaHeightClass}`} />
                      <div className="space-y-3 p-5">
                        <div className="h-6 w-2/3 animate-pulse rounded-lg bg-white/10" />
                        <div className="h-4 w-1/2 animate-pulse rounded-lg bg-white/5" />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : visualMatches && visualMatches.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
                {visualMatches.map((match, idx) => {
                  const bento = getBentoCardLayout(idx, visualMatches.length);
                  return (
                    <motion.article
                      key={match.id}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : {
                              y: -6,
                              scale: 1.006,
                              transition: { type: "spring", stiffness: 280, damping: 24 },
                            }
                      }
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.992 }}
                      onClick={() => handleOpenPlant(match.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleOpenPlant(match.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      className={`glass group relative flex cursor-pointer flex-col overflow-hidden rounded-[1.75rem] text-left transition-[border-color,box-shadow] duration-500 hover:border-emerald-300/45 hover:shadow-[0_24px_55px_-22px_rgba(16,185,129,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60 ${bento.spanClass}`}
                    >
                      {/* Smooth diagonal specular light sheen on hover */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[1.75rem]"
                      >
                        <div className="absolute -inset-y-8 left-0 w-1/2 -translate-x-[160%] -skew-x-12 bg-gradient-to-r from-transparent via-emerald-200/15 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[340%]" />
                        <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-emerald-400/80 via-gold/75 to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100" />
                      </div>

                      <div className={`eden-art-frame relative w-full overflow-hidden bg-forest-900 ${bento.mediaHeightClass}`}>
                        <BotanicalImageWithFallback
                          src={match.image?.thumbUrl || match.image?.url}
                          alt={`${match.commonName} (${match.scientificName})`}
                          scientificName={match.scientificName}
                          family={match.family}
                          division={match.division}
                          defaultWidth={480}
                          sizes={bento.sizes}
                          imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                        <span className="absolute left-3.5 top-3.5 rounded-full border border-emerald-300/40 bg-black/65 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-200 backdrop-blur-md">
                          {match.similarityScore}% {match.relevanceLabel ?? "Visual Match"}
                        </span>
                        <span className="absolute bottom-3 left-4 text-[11px] font-medium tracking-[0.14em] uppercase text-emerald-100/90">
                          {match.division} · {match.family}
                        </span>
                      </div>
                      <div className="relative flex flex-1 flex-col p-5">
                        <h3 className="truncate font-display text-2xl text-forest-50 transition-colors duration-300 group-hover:text-emerald-200">
                          {match.commonName}
                        </h3>
                        <p className="mt-0.5 truncate font-serif text-base italic text-forest-200/80">
                          {match.scientificName}
                        </p>
                        <p className="mt-2.5 line-clamp-2 font-serif text-[15px] leading-relaxed text-forest-100/75">
                          {match.description}
                        </p>
                        <div className="mt-auto border-t border-white/10 pt-3 text-[11px] text-emerald-200/80">
                          {match.matchReasons.join(" · ")}
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            ) : !visualError ? (
              <div className="glass-dark rounded-3xl p-8 text-center">
                <p className="font-display text-xl text-forest-50">
                  No confident botanical species match
                </p>
                <p className="mx-auto mt-2 max-w-lg font-serif text-base text-forest-100/75">
                  Try uploading a clearer close-up photograph of petals, leaves, or whole plant structure with natural lighting.
                </p>
              </div>
            ) : null}
          </section>
        ) : null}

        {/* Active Result Summary */}
        {!(visualSearching || visualError || visualMatches) ? (
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 text-xs tracking-wider uppercase text-forest-100/60 tabular-nums">
            <span>
              {totalMatching > 0
                ? `Showing ${startIndex.toLocaleString()}–${endIndex.toLocaleString()} of ${totalMatching.toLocaleString()} species`
                : isFetchingPage
                  ? "Querying global biodiversity archive…"
                  : "0 species found"}
              {urlQuery ? ` matching “${urlQuery}”` : ""}
              {browsableTotalPages > 1 ? ` · Page ${currentPage.toLocaleString()} of ${browsableTotalPages.toLocaleString()}` : ""}
            </span>
            {(urlQuery ||
              trait !== "all" ||
              (scope === "curated" ? division !== "All Plants" : division !== "all") ||
              favoritesOnly ||
              sort !== "featured") && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-emerald-200/85 underline-offset-4 hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
        ) : null}

        {!(visualSearching || visualError || visualMatches) && notice ? (
          <p className="mt-2 text-xs text-forest-200/65">{notice}</p>
        ) : null}

        {/* Error state for live world flora fetch */}
        {visualSearching || visualError || visualMatches ? null : fetchError && items.length === 0 && !isFetchingPage ? (
          <div className="glass-dark mt-8 rounded-3xl p-10 text-center">
            <p className="font-display text-2xl text-forest-50">
              Global biodiversity registry temporarily unreachable
            </p>
            <p className="mx-auto mt-2 max-w-lg font-serif text-lg text-forest-100/75">
              {fetchError}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="glass-floating inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm text-forest-50 transition hover:scale-105"
              >
                Reset & Retry Search
              </button>
            </div>
          </div>
        ) : isFetchingPage && items.length === 0 ? (
          /* Fixed-height Bento loading skeleton grid prevents CLS */
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
            {Array.from({ length: PAGE_SIZE }).map((_, idx) => {
              const bento = getBentoCardLayout(idx, PAGE_SIZE);
              return (
                <div
                  key={`skeleton-${idx}`}
                  className={`glass flex flex-col overflow-hidden rounded-[1.75rem] ${bento.spanClass}`}
                >
                  <div className={`w-full animate-pulse bg-forest-900/90 ${bento.mediaHeightClass}`} />
                  <div className="space-y-3 p-5">
                    <div className="h-6 w-3/4 animate-pulse rounded-lg bg-white/10" />
                    <div className="h-4 w-1/2 animate-pulse rounded-lg bg-white/5" />
                    <div className="h-10 w-full animate-pulse rounded-lg bg-white/5" />
                  </div>
                </div>
              );
            })}
          </div>
        ) : items.length > 0 ? (
          <div
            className={`mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6 transition-opacity duration-200 ${
              isFetchingPage ? "opacity-75" : "opacity-100"
            }`}
          >
            {items.map((plant, idx) => {
              const primaryImg = plant.image;
              const isBookmarked = favorites.includes(plant.id);
              const showToxicityNote =
                plant.toxicitySeverity && plant.toxicitySeverity !== "Non-toxic";
              const isPriorityCard = idx < 4;
              const isEagerCard = idx < 10;
              const bento = getBentoCardLayout(idx, items.length);

              return (
                <motion.article
                  key={plant.id}
                  initial={
                    shouldReduceMotion || skipEntranceAnimation
                      ? false
                      : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: skipEntranceAnimation ? 0 : 0.36,
                    delay: skipEntranceAnimation ? 0 : Math.min(idx * 0.018, 0.24),
                  }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: -6,
                          scale: 1.006,
                          transition: { type: "spring", stiffness: 280, damping: 24, mass: 0.85 },
                        }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.992 }}
                  onClick={() => handleOpenPlant(plant.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleOpenPlant(plant.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  data-cursor="flower"
                  className={`glass group relative flex cursor-pointer flex-col overflow-hidden rounded-[1.75rem] text-left transition-[border-color,box-shadow] duration-500 hover:border-emerald-300/45 hover:shadow-[0_26px_60px_-24px_rgba(16,185,129,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60 ${bento.spanClass}`}
                >
                  {/* Motion-graphics specular light sweep & bottom luminous hairline */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[1.75rem]"
                  >
                    <div className="absolute -inset-y-8 left-0 w-1/2 -translate-x-[160%] -skew-x-12 bg-gradient-to-r from-transparent via-emerald-200/15 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[340%]" />
                    <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-emerald-400/80 via-gold/75 to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  </div>

                  {/* Subtle emerald ambient glow on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-emerald-400/15 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className={`eden-art-frame relative w-full overflow-hidden bg-forest-900 ${bento.mediaHeightClass}`}>
                    <BotanicalImageWithFallback
                      src={primaryImg?.thumbUrl || primaryImg?.url}
                      alt={`${plant.commonName} (${plant.scientificName})`}
                      scientificName={plant.scientificName}
                      family={plant.family}
                      division={plant.division}
                      loading={isEagerCard ? "eager" : "lazy"}
                      fetchPriority={isPriorityCard ? "high" : "auto"}
                      widths={[360, 480, 640]}
                      defaultWidth={480}
                      sizes={bento.sizes}
                      imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleFavorite(plant.id, plant.commonName);
                      }}
                      aria-label={isBookmarked ? `Remove ${plant.commonName} bookmark` : `Bookmark ${plant.commonName}`}
                      className="absolute right-3.5 top-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/45 text-forest-50 backdrop-blur-md transition duration-300 hover:scale-110 hover:border-gold/55 hover:text-gold"
                    >
                      <Heart className={`h-4 w-4 ${isBookmarked ? "fill-gold text-gold" : ""}`} />
                    </button>

                    <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-end justify-between gap-2 text-white">
                      <span className="truncate text-[11px] font-medium tracking-[0.16em] uppercase text-emerald-100/90">
                        {plant.division} · {plant.family}
                      </span>
                      {primaryImg ? (
                        <span className="max-w-[42%] truncate text-[10px] text-white/75">
                          {primaryImg.isGenusRepresentative
                            ? `Genus Specimen · ${plant.genus || plant.scientificName.split(" ")[0]}`
                            : primaryImg.sourceName === "iNaturalist"
                              ? "iNaturalist"
                              : primaryImg.author}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="relative flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2
                          className={`truncate font-display leading-snug text-forest-50 transition-colors duration-300 group-hover:text-emerald-200 ${
                            bento.isFeaturedWide ? "text-2xl sm:text-[1.65rem]" : "text-xl sm:text-2xl"
                          }`}
                        >
                          {plant.commonName}
                        </h2>
                        <p className="mt-0.5 truncate font-serif text-base italic text-forest-200/80">
                          {plant.scientificName}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-forest-200/45 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-emerald-200" />
                    </div>

                    <p
                      className={`mt-2.5 font-serif text-[15px] leading-relaxed text-forest-100/75 ${
                        bento.isFeaturedWide ? "line-clamp-3" : "line-clamp-2"
                      }`}
                    >
                      {plant.description}
                    </p>

                    <div className="mt-auto pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-white/10 pt-3 text-xs text-forest-100/65">
                        <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                          <Globe2 className="h-3.5 w-3.5 shrink-0 text-emerald-300/75" />
                          <span className="truncate">
                            {plant.nativeSummary ||
                              (plant.observationsCount
                                ? `${plant.observationsCount.toLocaleString()} field records`
                                : plant.order
                                  ? `Order ${plant.order}`
                                  : `Family ${plant.family}`)}
                          </span>
                        </span>

                        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-gold transition-transform duration-300 group-hover:translate-x-0.5">
                          <Sparkles className="h-3 w-3" /> Full Monograph
                        </span>
                      </div>

                      {showToxicityNote ? (
                        <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-amber-300/85">
                          <AlertTriangle className="h-3 w-3 shrink-0" />
                          <span>{plant.toxicitySeverity}</span>
                        </p>
                      ) : null}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="glass-dark mt-10 rounded-3xl p-12 text-center">
            <p className="font-display text-2xl text-forest-50">No botanical specimens match this query</p>
            <p className="mx-auto mt-2 max-w-md font-serif text-lg text-forest-100/70">
              Try searching a genus, family like Orchidaceae or Polypodiaceae, a common name, or reset active filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="glass-floating mt-6 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm text-forest-50 transition hover:scale-105"
            >
              Reset Library Filters
            </button>
          </div>
        )}

        {/* True Page-Based Pagination */}
        {!(visualSearching || visualError || visualMatches) ? (
          <Pagination
            currentPage={currentPage}
            totalPages={browsableTotalPages}
            totalItems={totalMatching}
            pageSize={PAGE_SIZE}
            isLoading={isFetchingPage}
            onPageChange={handlePageChange}
          />
        ) : null}
      </div>
    </div>
  );
}

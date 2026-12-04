import type {
  BotanicalSuggestion,
  EnrichedBotanicalSpecies,
  GlobalArchiveScope,
  LibraryQueryResult,
  LibrarySortOption,
  VisualImageAnalysisSummary,
  VisualSearchMatch,
  WorldFloraDivision,
  WorldFloraQueryResult,
  WorldFloraSpeciesDetail,
} from "../data/encyclopedia/index";
import { isStaticHostingMode, setStaticHostingMode } from "./staticHosting";

export { isStaticHostingMode };

class StaticApiUnavailableError extends Error {
  constructor(message = "EDEN backend API is unavailable in static hosting mode.") {
    super(message);
    this.name = "StaticApiUnavailableError";
  }
}

function isStaticFallbackTrigger(err: unknown): boolean {
  return (
    isStaticHostingMode() ||
    err instanceof StaticApiUnavailableError ||
    err instanceof TypeError
  );
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(path, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        "X-Requested-With": "XMLHttpRequest",
        ...(init.headers as Record<string, string> | undefined),
      },
    });
  } catch {
    throw new StaticApiUnavailableError("Unable to reach EDEN backend API.");
  }

  const contentType = res.headers.get("content-type") ?? "";
  const isJson = contentType.toLowerCase().includes("application/json");
  const payload = isJson ? await res.json().catch(() => null) : null;

  if (!isJson && (res.ok || res.status === 404 || res.status === 405 || res.status >= 500)) {
    setStaticHostingMode(true);
    throw new StaticApiUnavailableError();
  }

  if (!res.ok) {
    const message =
      (payload && typeof payload === "object" && "error" in payload
        ? (payload as { error?: { message?: string } }).error?.message
        : undefined) || `Request failed (${res.status})`;
    throw new Error(message);
  }

  if (!payload || typeof payload !== "object") {
    setStaticHostingMode(true);
    throw new StaticApiUnavailableError();
  }

  setStaticHostingMode(false);
  return payload as T;
}

export const edenApi = {
  health: () => request<{ status: string; environment: string }>("/api/health"),
};

export interface PvzCatalogResponse {
  title: string;
  stages: {
    id: number;
    name: string;
    subtitle: string;
    startingSun: number;
    totalWaves: number;
    endless: boolean;
    rewardUnlock?: string;
  }[];
  plants: {
    id: string;
    name: string;
    cost: number;
    cooldownSec: number;
    unlockLevel: number;
    summary: string;
  }[];
}

export const edenGamesApi = {
  getPvzCatalog: () => request<PvzCatalogResponse>("/api/games/pvz/catalog"),
};

export interface LibraryCategoriesResponse {
  categories: string[];
  counts: Record<string, number>;
  totalSpecies: number;
  totalFamilies: number;
}

export interface WorldFloraOverviewResponse {
  totalDocumentedSpecies: number;
  totalPlantaeSpecies: number;
  totalIllustratedSpecies: number;
  curatedMonographs: number;
  scopes: {
    illustrated: { label: string; total: number; divisions: WorldFloraDivision[] };
    registry: { label: string; total: number; divisions: WorldFloraDivision[] };
  };
}

export interface VisualSearchResponse {
  analysis: VisualImageAnalysisSummary;
  matches: VisualSearchMatch[];
}

function isStaticActive(): boolean {
  return isStaticHostingMode();
}

const STATIC_WORLD_OVERVIEW: WorldFloraOverviewResponse = {
  totalDocumentedSpecies: 480116,
  totalPlantaeSpecies: 446842,
  totalIllustratedSpecies: 292857,
  curatedMonographs: 66,
  scopes: {
    illustrated: {
      label: "Illustrated World Flora",
      total: 292857,
      divisions: [
        { id: "all", label: "All Illustrated Flora", scientificGroup: "Plantae & Algae", count: 292857 },
        { id: "angiosperms", label: "Flowering Plants", scientificGroup: "Angiospermae", count: 259773 },
        { id: "ferns", label: "Ferns & Allies", scientificGroup: "Polypodiopsida", count: 8819 },
        { id: "conifers", label: "Conifers & Gymnosperms", scientificGroup: "Pinopsida", count: 699 },
        { id: "mosses", label: "Mosses & Bryophytes", scientificGroup: "Bryophyta", count: 5374 },
        { id: "algae", label: "Kelp & Algae", scientificGroup: "Chromista & Algae", count: 7791 },
      ],
    },
    registry: {
      label: "Complete Scientific Registry",
      total: 480116,
      divisions: [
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
      ],
    },
  },
};

export const edenLibraryApi = {
  getCategories: () => request<LibraryCategoriesResponse>("/api/library/categories"),

  suggestPlants: async (q: string, limit = 8): Promise<{ suggestions: BotanicalSuggestion[] }> => {
    if (isStaticActive()) {
      const { suggestBrowserPlants } = await import("./browserWorldFlora");
      return { suggestions: await suggestBrowserPlants(q, limit) };
    }
    try {
      return await request<{ suggestions: BotanicalSuggestion[] }>(
        `/api/library/suggest?q=${encodeURIComponent(q)}&limit=${limit}`,
      );
    } catch (err) {
      if (isStaticFallbackTrigger(err)) {
        const { suggestBrowserPlants } = await import("./browserWorldFlora");
        return { suggestions: await suggestBrowserPlants(q, limit) };
      }
      throw err;
    }
  },

  searchByImage: async (imageDataUrl: string): Promise<VisualSearchResponse> => {
    if (isStaticActive()) {
      const { searchBrowserPlantsByImage } = await import("./browserWorldFlora");
      return searchBrowserPlantsByImage(imageDataUrl);
    }
    try {
      return await request<VisualSearchResponse>("/api/library/search-by-image", {
        method: "POST",
        body: JSON.stringify({ imageDataUrl }),
      });
    } catch (err) {
      if (isStaticFallbackTrigger(err)) {
        const { searchBrowserPlantsByImage } = await import("./browserWorldFlora");
        return searchBrowserPlantsByImage(imageDataUrl);
      }
      throw err;
    }
  },

  getPlants: (params: {
    q?: string;
    category?: string;
    trait?: string;
    sort?: LibrarySortOption;
    page?: number;
    limit?: number;
    favoritesOnly?: boolean;
    favorites?: string[];
  }) => {
    const sp = new URLSearchParams();
    if (params.q) sp.set("q", params.q);
    if (params.category && params.category !== "All Plants") sp.set("category", params.category);
    if (params.trait && params.trait !== "all") sp.set("trait", params.trait);
    if (params.sort) sp.set("sort", params.sort);
    if (params.page) sp.set("page", String(params.page));
    if (params.limit) sp.set("limit", String(params.limit));
    if (params.favoritesOnly) sp.set("favoritesOnly", "1");
    if (params.favorites && params.favorites.length > 0) sp.set("favorites", params.favorites.join(","));
    const qs = sp.toString();
    return request<LibraryQueryResult>(`/api/library/plants${qs ? `?${qs}` : ""}`);
  },

  getPlantById: async (id: string): Promise<{ plant: EnrichedBotanicalSpecies }> => {
    if (isStaticActive()) {
      throw new StaticApiUnavailableError();
    }
    return request<{ plant: EnrichedBotanicalSpecies }>(`/api/library/plants/${encodeURIComponent(id)}`);
  },

  getWorldOverview: async (): Promise<WorldFloraOverviewResponse> => {
    if (isStaticActive()) {
      return STATIC_WORLD_OVERVIEW;
    }
    try {
      const data = await request<WorldFloraOverviewResponse>("/api/library/world/overview");
      if (!data?.scopes?.illustrated?.divisions || !data?.scopes?.registry?.divisions) {
        return STATIC_WORLD_OVERVIEW;
      }
      return data;
    } catch (err) {
      if (isStaticFallbackTrigger(err)) {
        return STATIC_WORLD_OVERVIEW;
      }
      throw err;
    }
  },

  getWorldPlants: async (params: {
    scope: GlobalArchiveScope;
    division?: string;
    trait?: string;
    q?: string;
    sort?: LibrarySortOption;
    page?: number;
    limit?: number;
    favoritesOnly?: boolean;
    favorites?: string[];
  }): Promise<WorldFloraQueryResult> => {
    const runBrowserDirect = async () => {
      const { queryBrowserWorldFlora } = await import("./browserWorldFlora");
      return queryBrowserWorldFlora({
        scope: params.scope,
        division: params.division ?? "all",
        trait: params.trait,
        q: params.q ?? "",
        sort: params.sort,
        page: params.page ?? 1,
        limit: params.limit ?? 24,
      });
    };

    if (isStaticActive()) {
      return runBrowserDirect();
    }

    const sp = new URLSearchParams();
    sp.set("scope", params.scope);
    if (params.division && params.division !== "all") sp.set("division", params.division);
    if (params.trait && params.trait !== "all") sp.set("trait", params.trait);
    if (params.q) sp.set("q", params.q);
    if (params.sort) sp.set("sort", params.sort);
    if (params.page) sp.set("page", String(params.page));
    if (params.limit) sp.set("limit", String(params.limit));
    if (params.favoritesOnly) sp.set("favoritesOnly", "1");
    if (params.favorites && params.favorites.length > 0) sp.set("favorites", params.favorites.join(","));

    try {
      return await request<WorldFloraQueryResult>(`/api/library/world/plants?${sp.toString()}`);
    } catch (err) {
      if (isStaticFallbackTrigger(err)) {
        return runBrowserDirect();
      }
      throw err;
    }
  },

  getWorldSpeciesById: async (id: string): Promise<{ species: WorldFloraSpeciesDetail }> => {
    const runBrowserDirect = async () => {
      const { getBrowserWorldSpeciesById } = await import("./browserWorldFlora");
      const species = await getBrowserWorldSpeciesById(id);
      if (!species) throw new Error("Botanical species not found.");
      return { species };
    };

    if (isStaticActive()) {
      return runBrowserDirect();
    }

    try {
      return await request<{ species: WorldFloraSpeciesDetail }>(
        `/api/library/world/species/${encodeURIComponent(id)}`,
      );
    } catch (err) {
      if (isStaticFallbackTrigger(err)) {
        return runBrowserDirect();
      }
      throw err;
    }
  },
};

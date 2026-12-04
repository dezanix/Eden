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
import {
  getBrowserWorldSpeciesById,
  queryBrowserWorldFlora,
  searchBrowserPlantsByImage,
  suggestBrowserPlants,
} from "./browserWorldFlora";

let staticHostingMode = false;

export function isStaticHostingMode(): boolean {
  return staticHostingMode;
}

class StaticApiUnavailableError extends Error {
  constructor(message = "EDEN backend API is unavailable in static hosting mode.") {
    super(message);
    this.name = "StaticApiUnavailableError";
  }
}

function isStaticFallbackTrigger(err: unknown): boolean {
  return (
    staticHostingMode ||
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
    staticHostingMode = true;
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
    staticHostingMode = true;
    throw new StaticApiUnavailableError();
  }

  staticHostingMode = false;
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

export const edenLibraryApi = {
  getCategories: () => request<LibraryCategoriesResponse>("/api/library/categories"),

  suggestPlants: async (q: string, limit = 8): Promise<{ suggestions: BotanicalSuggestion[] }> => {
    if (staticHostingMode) {
      return { suggestions: await suggestBrowserPlants(q, limit) };
    }
    try {
      return await request<{ suggestions: BotanicalSuggestion[] }>(
        `/api/library/suggest?q=${encodeURIComponent(q)}&limit=${limit}`,
      );
    } catch (err) {
      if (isStaticFallbackTrigger(err)) {
        return { suggestions: await suggestBrowserPlants(q, limit) };
      }
      throw err;
    }
  },

  searchByImage: async (imageDataUrl: string): Promise<VisualSearchResponse> => {
    if (staticHostingMode) {
      return searchBrowserPlantsByImage(imageDataUrl);
    }
    try {
      return await request<VisualSearchResponse>("/api/library/search-by-image", {
        method: "POST",
        body: JSON.stringify({ imageDataUrl }),
      });
    } catch (err) {
      if (isStaticFallbackTrigger(err)) {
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

  getPlantById: (id: string) =>
    request<{ plant: EnrichedBotanicalSpecies }>(`/api/library/plants/${encodeURIComponent(id)}`),

  getWorldOverview: () => request<WorldFloraOverviewResponse>("/api/library/world/overview"),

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
    const runBrowserDirect = () =>
      queryBrowserWorldFlora({
        scope: params.scope,
        division: params.division ?? "all",
        trait: params.trait,
        q: params.q ?? "",
        sort: params.sort,
        page: params.page ?? 1,
        limit: params.limit ?? 24,
      });

    if (staticHostingMode) {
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
      const species = await getBrowserWorldSpeciesById(id);
      if (!species) throw new Error("Botanical species not found.");
      return { species };
    };

    if (staticHostingMode) {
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

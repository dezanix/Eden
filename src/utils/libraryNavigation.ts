const LAST_URL_KEY = "eden:library:lastUrl";
const SCROLL_KEY = "eden:library:scroll";
const RESTORE_PENDING_KEY = "eden:library:restorePending";

export interface SavedLibraryScroll {
  key: string;
  y: number;
  savedAt: number;
}

export function saveLastLibraryUrl(pathname: string, search: string): void {
  if (typeof window === "undefined") return;
  try {
    const full = `${pathname}${search}`;
    window.sessionStorage.setItem(LAST_URL_KEY, full);
  } catch {
    // Ignore storage quota errors
  }
}

export function getLastLibraryUrl(): string {
  if (typeof window === "undefined") return "/collection";
  try {
    const stored = window.sessionStorage.getItem(LAST_URL_KEY);
    if (stored && stored.startsWith("/collection")) {
      return stored;
    }
  } catch {
    // Ignore storage errors
  }
  return "/collection";
}

export function saveLibraryScrollPosition(search: string, y: number): void {
  if (typeof window === "undefined") return;
  try {
    const payload: SavedLibraryScroll = {
      key: search || "",
      y: Math.max(0, Math.round(y)),
      savedAt: Date.now(),
    };
    window.sessionStorage.setItem(SCROLL_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage errors
  }
}

export function readLibraryScrollPosition(search: string): number | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(SCROLL_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedLibraryScroll>;
    if (typeof parsed.y !== "number" || typeof parsed.key !== "string") return null;
    if (parsed.key !== (search || "")) return null;
    if (Date.now() - (parsed.savedAt ?? 0) > 1000 * 60 * 60) return null;
    return parsed.y;
  } catch {
    return null;
  }
}

export function clearLibraryScrollPosition(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(SCROLL_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function markLibraryScrollRestorePending(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(RESTORE_PENDING_KEY, "1");
  } catch {
    // Ignore storage errors
  }
}

export function consumeLibraryScrollRestorePending(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const flag = window.sessionStorage.getItem(RESTORE_PENDING_KEY);
    if (flag === "1") {
      window.sessionStorage.removeItem(RESTORE_PENDING_KEY);
      return true;
    }
  } catch {
    // Ignore storage errors
  }
  return false;
}

export function peekLibraryScrollRestorePending(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(RESTORE_PENDING_KEY) === "1";
  } catch {
    return false;
  }
}

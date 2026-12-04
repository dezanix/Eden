import { useEffect, useState, type FormEvent } from "react";
import { ChevronLeft, ChevronRight, CornerDownLeft, Loader2 } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  isLoading?: boolean;
  onPageChange: (page: number) => void;
}

type PageToken = number | "ellipsis-left" | "ellipsis-right";

function buildPageTokens(currentPage: number, totalPages: number): PageToken[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const tokens: PageToken[] = [1];
  const left = Math.max(2, currentPage - 1);
  const right = Math.min(totalPages - 1, currentPage + 1);

  if (left > 2) {
    tokens.push("ellipsis-left");
  }
  for (let p = left; p <= right; p += 1) {
    tokens.push(p);
  }
  if (right < totalPages - 1) {
    tokens.push("ellipsis-right");
  }
  tokens.push(totalPages);
  return tokens;
}

export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  isLoading = false,
  onPageChange,
}: PaginationProps) {
  const [jumpValue, setJumpValue] = useState(String(currentPage));

  useEffect(() => {
    setJumpValue(String(currentPage));
  }, [currentPage]);

  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(totalItems, currentPage * pageSize);
  const tokens = buildPageTokens(currentPage, totalPages);

  const handleJumpSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = Number.parseInt(jumpValue.trim(), 10);
    if (Number.isNaN(parsed)) {
      setJumpValue(String(currentPage));
      return;
    }
    const clamped = Math.max(1, Math.min(totalPages, parsed));
    setJumpValue(String(clamped));
    if (clamped !== currentPage) {
      onPageChange(clamped);
    }
  };

  return (
    <nav
      aria-label="Botanical library pagination"
      className="mt-12 flex flex-col gap-5 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:justify-between"
    >
      <p className="flex items-center justify-center gap-2 text-xs tracking-wider uppercase text-forest-100/65 tabular-nums lg:justify-start">
        <span>
          Species {startItem.toLocaleString()}–{endItem.toLocaleString()} of {totalItems.toLocaleString()}
        </span>
        {isLoading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-emerald-300" aria-label="Loading page" />
        ) : null}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1 || isLoading}
          aria-label="Previous page"
          className="glass inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-medium text-forest-100 transition hover:border-emerald-300/45 disabled:pointer-events-none disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Previous</span>
        </button>

        {/* Numbered desktop & tablet tokens */}
        <div className="hidden items-center gap-1.5 sm:flex">
          {tokens.map((token) => {
            if (typeof token !== "number") {
              return (
                <span
                  key={token}
                  aria-hidden="true"
                  className="px-2 text-xs text-forest-200/50 select-none"
                >
                  …
                </span>
              );
            }
            const active = token === currentPage;
            return (
              <button
                key={token}
                type="button"
                onClick={() => onPageChange(token)}
                disabled={isLoading}
                aria-label={`Page ${token}`}
                aria-current={active ? "page" : undefined}
                className={`inline-flex h-9 min-w-9 shrink-0 items-center justify-center rounded-xl border px-2.5 text-xs font-medium tabular-nums transition ${
                  active
                    ? "border-emerald-300/60 bg-emerald-400/20 text-forest-50"
                    : "border-white/10 bg-black/20 text-forest-100/75 hover:border-white/25 hover:text-forest-50"
                }`}
              >
                {token.toLocaleString()}
              </button>
            );
          })}
        </div>

        {/* Compact mobile page indicator */}
        <span className="inline-flex items-center px-2.5 text-xs font-medium text-forest-100/80 tabular-nums sm:hidden">
          {currentPage.toLocaleString()} / {totalPages.toLocaleString()}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages || isLoading}
          aria-label="Next page"
          className="glass inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-medium text-forest-100 transition hover:border-emerald-300/45 disabled:pointer-events-none disabled:opacity-40"
        >
          <span>Next</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>

        {/* Direct Page Jump Input */}
        <form
          onSubmit={handleJumpSubmit}
          className="ml-0 flex items-center gap-1.5 rounded-xl border border-emerald-300/20 bg-black/25 px-2.5 py-1 sm:ml-2"
        >
          <label htmlFor="eden-page-jump" className="text-[11px] whitespace-nowrap text-forest-100/65">
            Go to
          </label>
          <input
            id="eden-page-jump"
            type="number"
            inputMode="numeric"
            min={1}
            max={totalPages}
            value={jumpValue}
            onChange={(e) => setJumpValue(e.target.value)}
            aria-label={`Jump to page between 1 and ${totalPages}`}
            className="w-16 rounded-lg border border-white/10 bg-forest-950/80 px-2 py-1 text-center font-mono text-xs text-forest-50 tabular-nums focus:border-emerald-300/60 focus:outline-none"
          />
          <button
            type="submit"
            disabled={isLoading}
            aria-label="Jump to entered page"
            className="inline-flex items-center gap-1 rounded-lg border border-emerald-300/35 bg-emerald-600/75 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-45"
          >
            <span>Go</span>
            <CornerDownLeft className="h-3 w-3" />
          </button>
        </form>
      </div>
    </nav>
  );
}

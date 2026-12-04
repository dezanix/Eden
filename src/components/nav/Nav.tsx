import { NavLink } from "react-router-dom";
import { Compass, Flower2, Gamepad2, Leaf, Moon, Sun } from "lucide-react";
import WeatherControls from "../weather/WeatherControls";
import { useAppStore } from "../../store/useAppStore";

const LINKS = [
  { to: "/", label: "Explore", shortLabel: "Explore", icon: Compass, end: true },
  { to: "/games", label: "Games", shortLabel: "Games", icon: Gamepad2, end: false },
  { to: "/collection", label: "Botanical Library", shortLabel: "Library", icon: Flower2, end: false },
];

export default function Nav() {
  const theme = useAppStore((s) => s.theme);
  const setTheme = useAppStore((s) => s.setTheme);

  return (
    <>
      <header className="glass-dark fixed inset-x-0 top-0 z-50 border-b border-emerald-300/15 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.65)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3.5 py-2.5 sm:gap-3 sm:px-6 md:px-8">
          <NavLink to="/" className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-800 text-white">
              <Leaf className="h-4 w-4" />
            </span>
            <span className="font-display text-lg tracking-[0.24em] text-forest-50 sm:text-xl sm:tracking-[0.35em]">EDEN</span>
          </NavLink>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-full px-4 py-1.5 text-sm transition ${
                    isActive
                      ? "border border-emerald-400/35 bg-emerald-800/75 text-white"
                      : "text-forest-100/80 hover:bg-white/5 hover:text-forest-50"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <WeatherControls />
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-forest-100/85 transition hover:bg-white/10"
            >
              {theme === "dark" ? <Sun className="h-4 w-4 text-gold" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <nav className="glass-dark fixed inset-x-0 bottom-0 z-50 border-t border-emerald-300/15 md:hidden" aria-label="Mobile">
        <div className="flex items-center justify-around px-1 py-1.5">
          {LINKS.map((l) => {
            const Icon = l.icon;
            return (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-2xl px-1 py-1 text-[10px] tracking-wide transition ${
                    isActive ? "text-emerald-200" : "text-forest-100/60"
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="max-w-full truncate">{l.shortLabel}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </>
  );
}

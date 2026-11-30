import { NavLink, useLocation } from "react-router-dom";
import { Leaf, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
import { useAppStore } from "../../store/useAppStore";

const LINKS = [
  { to: "/", label: "Explore" },
  { to: "/garden", label: "My Garden" },
  { to: "/collection", label: "Collection" },
  { to: "/journal", label: "Journal" },
  { to: "/profile", label: "Profile" },
];

export default function Nav() {
  const location = useLocation();
  const sound = useAppStore((s) => s.sound);
  const setSound = useAppStore((s) => s.setSound);
  const [soundOpen, setSoundOpen] = useState(false);

  const isActive = (to: string) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  return (
    <>
      <header className="glass-dark fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
          <NavLink to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-300/40 bg-emerald-900/40">
              <Leaf className="h-4 w-4 text-emerald-200" />
            </span>
            <span className="font-display text-xl tracking-[0.35em] text-forest-50">EDEN</span>
          </NavLink>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm transition ${isActive ? "bg-emerald-800/60 text-emerald-50" : "text-forest-100/80 hover:bg-white/5 hover:text-forest-50"}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="relative">
            <button
              type="button"
              onClick={() => setSound((s) => ({ ...s, enabled: !s.enabled }))}
              aria-label={sound.enabled ? "Mute ambient sound" : "Enable ambient sound"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-300/30 bg-emerald-900/40 text-emerald-100 transition hover:bg-emerald-800/50"
            >
              {sound.enabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
            {sound.enabled ? (
              <div className="glass-light absolute right-0 top-12 z-50 mt-2 w-56 rounded-2xl p-3">
                <label className="block text-[10px] tracking-[0.2em] text-moss-700 uppercase">Ambience</label>
                <select
                  value={sound.ambience}
                  onChange={(e) => setSound({ ...sound, ambience: e.target.value as typeof sound.ambience })}
                  className="mt-1 w-full rounded-lg border border-moss-200 bg-white/70 px-2 py-1.5 text-sm text-moss-900"
                >
                  <option value="forest">Forest</option>
                  <option value="meadow">Meadow</option>
                  <option value="night">Night</option>
                  <option value="tropical">Tropical</option>
                </select>
                <label className="mt-2 block text-[10px] tracking-[0.2em] text-moss-700 uppercase">Volume</label>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={sound.volume}
                  onChange={(e) => setSound({ ...sound, volume: Number(e.target.value) })}
                  className="w-full accent-emerald-700"
                />
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <nav className="glass-dark fixed inset-x-0 bottom-0 z-50 md:hidden" aria-label="Mobile">
        <div className="flex items-center justify-around px-2 py-2">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `flex flex-1 flex-col items-center gap-0.5 rounded-2xl px-2 py-1.5 text-[10px] tracking-wide transition ${isActive ? "text-emerald-100" : "text-forest-100/60"}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}

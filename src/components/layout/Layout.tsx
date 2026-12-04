import { Outlet } from "react-router-dom";
import Nav from "../nav/Nav";
import WeatherOverlay from "../weather/WeatherOverlay";
import { useAmbientSound } from "../../hooks/useAmbientSound";

export default function Layout() {
  useAmbientSound();

  return (
    <div className="relative min-h-screen bg-forest-950 font-body text-forest-100">
      <WeatherOverlay />
      <Nav />
      <main className="relative z-10 pb-24 md:pb-10">
        <Outlet />
      </main>
      <footer className="relative z-10 border-t border-forest-800/60 py-10 text-center">
        <p className="eyebrow text-forest-300/70">EDEN</p>
        <p className="mt-2 font-serif text-lg text-forest-100/70">
          Botanical defense meets the living flora archive.
        </p>
        <p className="mt-1 text-xs text-forest-300/50">
          Play Plants vs. Zombies · Explore 480,000+ documented plant species · Atmospheric ASMR soundscapes.
        </p>
      </footer>
    </div>
  );
}

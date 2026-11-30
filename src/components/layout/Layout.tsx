import { Outlet } from "react-router-dom";
import Nav from "../nav/Nav";
import { useAmbientSound } from "../../hooks/useAmbientSound";

export default function Layout() {
  useAmbientSound();

  return (
    <div className="relative min-h-screen bg-forest-950 font-body text-forest-100">
      <Nav />
      <main className="relative z-10 pb-24 md:pb-10">
        <Outlet />
      </main>
      <footer className="relative z-10 border-t border-forest-800/60 py-10 text-center">
        <p className="eyebrow text-forest-300/70">EDEN</p>
        <p className="mt-2 font-serif text-lg text-forest-100/70">Grow your own little universe.</p>
        <p className="mt-1 text-xs text-forest-300/50">A living digital garden — crafted with stillness.</p>
      </footer>
    </div>
  );
}

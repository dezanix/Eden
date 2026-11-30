import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Layout from "./components/layout/Layout";
import Cursor from "./components/cursor/Cursor";
import LoadingScreen from "./components/loading/LoadingScreen";
import ReloadOverlay from "./components/reload/ReloadOverlay";
import Home from "./pages/Home/Home";
import Garden from "./pages/Garden/Garden";
import Collection from "./pages/Collection/Collection";
import Journal from "./pages/Journal/Journal";
import Achievements from "./pages/Achievements/Achievements";
import Profile from "./pages/Profile/Profile";
import { useAppStore } from "./store/useAppStore";

const GROWTH_TICK_MS = 2000;
const GROWTH_DELTA = 0.05;

function GrowthEngine() {
  useEffect(() => {
    const timer = window.setInterval(() => {
      const { plants, plantedIds } = useAppStore.getState();
      let changed = false;
      const nextPlants = { ...plants };
      for (const id of plantedIds) {
        const plant = nextPlants[id];
        if (!plant) continue;
        const durationMs = plant.durationMs ?? 86_400_000;
        const elapsed = Date.now() - plant.updatedAt;
        const delta = Math.min(0.05, (elapsed / durationMs) * 0.05);
        const progress = Math.min(1, plant.progress + delta);
        if (progress !== plant.progress) {
          nextPlants[id] = { ...plant, progress, updatedAt: Date.now() };
          changed = true;
        }
      }
      if (changed) useAppStore.setState({ plants: nextPlants });
    }, GROWTH_TICK_MS);
    return () => window.clearInterval(timer);
  }, []);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="garden" element={<Garden />} />
          <Route path="collection" element={<Collection />} />
          <Route path="journal" element={<Journal />} />
          <Route path="achievements" element={<Achievements />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const theme = useAppStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-forest-950 font-body text-forest-100">
      <Cursor />
      <LoadingScreen />
      <ReloadOverlay />
      <GrowthEngine />
      <AnimatedRoutes />
    </div>
  );
}

import { Suspense, lazy, useEffect, useRef } from "react";
import { Navigate, Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Layout from "./components/layout/Layout";
import Cursor from "./components/cursor/Cursor";
import LoadingScreen from "./components/loading/LoadingScreen";
import ToastBanner from "./components/toast/ToastBanner";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { FirebaseProvider } from "./contexts/FirebaseContext";
import Home from "./pages/Home/Home";
import { useAppStore } from "./store/useAppStore";
import {
  peekLibraryScrollRestorePending,
  readLibraryScrollPosition,
} from "./utils/libraryNavigation";

const GamesHub = lazy(() => import("./pages/Games/GamesHub"));
const PlantsVsZombiesPage = lazy(() => import("./pages/Games/PlantsVsZombiesPage"));
const Collection = lazy(() => import("./pages/Collection/Collection"));
const PlantDetail = lazy(() => import("./pages/Collection/PlantDetail"));

function RouteFallback() {
  return <div className="min-h-screen bg-forest-950" aria-hidden="true" />;
}

function ScrollToTop() {
  const { pathname, search } = useLocation();
  const navigationType = useNavigationType();
  const prevPathnameRef = useRef<string>(pathname);

  useEffect(() => {
    const prevPath = prevPathnameRef.current;
    prevPathnameRef.current = pathname;

    // Only react to route path changes, not query-param pagination changes within /collection
    if (prevPath === pathname) return;

    // Preserve scroll on browser Back/Forward (POP) or explicit Back-to-Library navigation
    if (navigationType === "POP") return;
    if (pathname === "/collection" && peekLibraryScrollRestorePending() && readLibraryScrollPosition(search) !== null) {
      return;
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, search, navigationType]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<RouteFallback />}>
        <Routes location={location} key={location.pathname}>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="games" element={<GamesHub />} />
            <Route path="games/plants-vs-zombies" element={<PlantsVsZombiesPage />} />
            <Route path="collection" element={<Collection />} />
            <Route path="collection/:plantId" element={<PlantDetail />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  const theme = useAppStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <div className="relative min-h-screen overflow-x-clip bg-forest-950 font-body text-forest-100">
          <Cursor />
          <LoadingScreen />
          <ToastBanner />
          <ScrollToTop />
          <AnimatedRoutes />
        </div>
      </FirebaseProvider>
    </ErrorBoundary>
  );
}

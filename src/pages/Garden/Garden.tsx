import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eraser,
  Maximize,
  Move,
  MousePointer2,
  Pencil,
  Plus,
  Redo2,
  RotateCcw,
  Sprout,
  Trash2,
  Undo2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import GardenCanvas, { type PlaceableItem } from "../../components/garden/GardenCanvas";
import { ENVIRONMENTS, useAppStore } from "../../store/useAppStore";
import { PLANTS } from "../../data/plants";
import type { Camera } from "../../types";

const TOOLS = [
  { id: "select", label: "Select", icon: MousePointer2 },
  { id: "plant", label: "Plant", icon: Sprout },
  { id: "move", label: "Move", icon: Move },
  { id: "erase", label: "Erase", icon: Eraser },
  { id: "decorate", label: "Decorate", icon: Pencil },
] as const;

const PLACEABLES: PlaceableItem[] = [
  { key: "lumina-moss", type: "herb", speciesId: "lumina-moss", name: "Lumina Moss" },
  { key: "verdigris-foxglove", type: "flower", speciesId: "verdigris-foxglove", name: "Verdigris Foxglove" },
  { key: "whispering-birch", type: "tree", speciesId: "whispering-birch", name: "Whispering Birch" },
  { key: "ember-root", type: "flower", speciesId: "ember-root", name: "Ember Root" },
  { key: "rock", type: "rock", name: "River Rock" },
  { key: "pond", type: "pond", name: "Pond" },
  { key: "lantern", type: "lantern", name: "Lantern" },
  { key: "fence", type: "fence", name: "Fence" },
  { key: "bench", type: "bench", name: "Bench" },
  { key: "path", type: "path", name: "Path" },
];

const STAGES = ["Seed", "Sprout", "Young Plant", "Mature", "Blooming"];

export default function Garden() {
  const tool = useAppStore((s) => s.tool);
  const setTool = useAppStore((s) => s.setTool);
  const env = useAppStore((s) => s.env);
  const setEnv = useAppStore((s) => s.setEnv);
  const setTheme = useAppStore((s) => s.setTheme);
  const objects = useAppStore((s) => s.objects);
  const plants = useAppStore((s) => s.plants);
  const plantedIds = useAppStore((s) => s.plantedIds);
  const stats = useAppStore((s) => s.stats);
  const theme = useAppStore((s) => s.theme);

  const [camera, setCamera] = useState<Camera>({ x: 50, y: 50, scale: 0.8 });
  const [selectedIdLocal, setSelectedIdLocal] = useState<string | null>(null);
  const [placementItem, setPlacementItem] = useState<PlaceableItem | null>(null);
  const [inventoryOpen, setInventoryOpen] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCamera({ x: 50, y: 50, scale: 0.8 });
  }, [env.id]);

  const selectedObject = objects.find((o) => o.id === selectedIdLocal) ?? null;
  const selectedPlant = selectedObject?.speciesId ? PLANTS.find((p) => p.id === selectedObject.speciesId) : undefined;

  const onPlaceItem = (item: PlaceableItem) => {
    setTool(item.speciesId ? "plant" : "decorate");
    setPlacementItem(item);
  };

  const fullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void wrapRef.current?.requestFullscreen();
  };

  const undo = () => useAppStore.getState().undo();
  const redo = () => useAppStore.getState().redo();

  const save = () => {
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 1600);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-forest-950">
      <div ref={wrapRef} className="absolute inset-0">
        <GardenCanvas
          camera={camera}
          onCameraChange={setCamera}
          selectedId={selectedIdLocal}
          onSelect={setSelectedIdLocal}
          placementItem={placementItem}
        />
      </div>

      {/* Toolbar */}
      <div className="glass-dark absolute top-20 left-4 z-40 flex flex-col gap-2 rounded-3xl p-2 md:top-24">
        {TOOLS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTool(t.id)}
              aria-label={t.label}
              className={`flex h-11 w-11 items-center justify-center rounded-2xl transition ${tool === t.id ? "bg-emerald-700/70 text-emerald-50" : "text-forest-100/80 hover:bg-white/5"}`}
            >
              <Icon className="h-5 w-5" />
            </button>
          );
        })}
        <div className="mx-2 my-1 h-px bg-white/10" />
        <button type="button" onClick={undo} aria-label="Undo" className="flex h-11 w-11 items-center justify-center rounded-2xl text-forest-100/80 hover:bg-white/5">
          <Undo2 className="h-5 w-5" />
        </button>
        <button type="button" onClick={redo} aria-label="Redo" className="flex h-11 w-11 items-center justify-center rounded-2xl text-forest-100/80 hover:bg-white/5">
          <Redo2 className="h-5 w-5" />
        </button>
        <div className="mx-2 my-1 h-px bg-white/10" />
        <button type="button" onClick={() => setCamera({ ...camera, scale: Math.max(0.2, camera.scale / 1.25) })} aria-label="Zoom out" className="flex h-11 w-11 items-center justify-center rounded-2xl text-forest-100/80 hover:bg-white/5">
          <ZoomOut className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => setCamera({ ...camera, scale: Math.min(6, camera.scale * 1.25) })} aria-label="Zoom in" className="flex h-11 w-11 items-center justify-center rounded-2xl text-forest-100/80 hover:bg-white/5">
          <ZoomIn className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => setCamera({ x: 50, y: 50, scale: 0.8 })} aria-label="Reset camera" className="flex h-11 w-11 items-center justify-center rounded-2xl text-forest-100/80 hover:bg-white/5">
          <RotateCcw className="h-5 w-5" />
        </button>
        <button type="button" onClick={fullscreen} aria-label="Fullscreen" className="flex h-11 w-11 items-center justify-center rounded-2xl text-forest-100/80 hover:bg-white/5">
          <Maximize className="h-5 w-5" />
        </button>
      </div>

      {/* Selected object panel */}
      <AnimatePresence>
        {selectedObject ? (
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            className="glass-dark absolute top-36 right-4 z-40 w-64 rounded-3xl p-5"
          >
            <p className="eyebrow text-emerald-200/70">Garden Object</p>
            <h3 className="mt-1 font-display text-xl capitalize text-forest-50">{selectedObject.type.replace(/-/g, " ")}</h3>
            {selectedPlant ? <p className="mt-1 font-serif text-sm text-forest-100/70">{selectedPlant.name}</p> : null}
            <label className="mt-4 block text-[10px] tracking-[0.2em] text-forest-100/60 uppercase">Rotate</label>
            <input type="range" min={-180} max={180} value={selectedObject.rotation} onChange={(e) => useAppStore.getState().updateObject(selectedObject.id, { rotation: Number(e.target.value) })} className="w-full accent-emerald-400" />
            <label className="mt-3 block text-[10px] tracking-[0.2em] text-forest-100/60 uppercase">Scale</label>
            <input type="range" min={0.5} max={3} step={0.05} value={selectedObject.scale} onChange={(e) => useAppStore.getState().updateObject(selectedObject.id, { scale: Number(e.target.value) })} className="w-full accent-emerald-400" />
            <button
              type="button"
              onClick={() => {
                useAppStore.getState().removeObjects([selectedObject.id]);
                setSelectedIdLocal(null);
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-red-300/30 bg-red-900/30 px-3 py-2 text-sm text-red-100 transition hover:bg-red-800/40"
            >
              <Trash2 className="h-4 w-4" /> Remove
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Inventory + growth drawer */}
      <AnimatePresence>
        {inventoryOpen ? (
          <>
            <div className="absolute inset-0 z-30 bg-black/30" onClick={() => setInventoryOpen(false)} />
            <motion.aside
              className="glass-dark absolute top-20 right-0 z-40 w-80 rounded-l-3xl p-5" style={{ height: "calc(100vh - 7rem)" }}
              initial={{ x: 100 }}
              animate={{ x: 0 }}
              exit={{ x: 100 }}
            >
              <div className="flex items-center justify-between">
                <p className="eyebrow text-emerald-200/70">Garden</p>
                <button type="button" onClick={() => setInventoryOpen(false)} className="text-forest-100/70 hover:text-forest-50">Close</button>
              </div>
              <p className="mt-2 text-xs text-forest-100/60">Pick a tool, then place from the world.</p>
              <div className="mt-4 max-h-[38vh] space-y-2 overflow-y-auto">
                {PLACEABLES.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => onPlaceItem(item)}
                    className="flex w-full items-center justify-between rounded-2xl border border-white/10 px-3 py-2 text-left transition hover:border-emerald-300/40 hover:bg-white/5"
                  >
                    <span className="text-sm text-forest-100">{item.name}</span>
                    <Plus className="h-4 w-4 text-emerald-300" />
                  </button>
                ))}
              </div>
              {plantedIds.length > 0 ? (
                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="eyebrow text-emerald-200/70">Growth</p>
                  <div className="mt-3 space-y-3">
                    {plantedIds.map((id) => {
                      const plant = plants[id];
                      const def = PLANTS.find((p) => p.id === id);
                      if (!plant || !def) return null;
                      const stage = plant.bloomed || plant.progress >= 0.8 ? 4 : plant.progress >= 0.55 ? 3 : plant.progress >= 0.35 ? 2 : plant.progress >= 0.15 ? 1 : 0;
                      const pct = Math.round(plant.progress * 100);
                      return (
                        <div key={id} className="rounded-2xl border border-white/10 p-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-forest-100">{def.name}</span>
                            <span className="text-xs text-forest-100/60">{STAGES[stage]}</span>
                          </div>
                          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                            <div className="h-full rounded-full bg-emerald-400" style={{ width: `${pct}%` }} />
                          </div>
                          <div className="mt-2 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => useAppStore.getState().waterPlant(id)}
                              className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-emerald-300/30 px-2 py-1.5 text-xs text-emerald-100 transition hover:bg-emerald-900/40"
                            >
                              <Plus className="h-3 w-3" /> Water
                            </button>
                            <button
                              type="button"
                              onClick={() => useAppStore.getState().collectBloom(id)}
                              className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-gold/30 bg-gold/10 px-2 py-1.5 text-xs text-gold transition hover:bg-gold/20"
                            >
                              Bloom
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>

      {/* Customize */}
      <AnimatePresence>
        {customizeOpen ? (
          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }} className="glass-dark absolute top-36 right-4 z-40 w-80 rounded-3xl p-5">
            <p className="eyebrow text-emerald-200/70">Customize</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {ENVIRONMENTS.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setEnv(e)}
                  className={`rounded-2xl border px-3 py-2 text-left text-sm transition ${env.id === e.id ? "border-emerald-300/60 bg-emerald-900/50 text-forest-50" : "border-white/10 text-forest-100/80 hover:bg-white/5"}`}
                >
                  {e.name}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="mt-4 w-full rounded-2xl border border-white/10 px-3 py-2 text-sm text-forest-100 transition hover:bg-white/5"
            >
              Switch to {theme === "dark" ? "Light" : "Dark"} Theme
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Bottom bar */}
      <div className="glass-dark absolute bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2">
        <button type="button" onClick={() => setInventoryOpen((v) => !v)} className="flex items-center gap-2 rounded-full px-4 py-2 text-sm text-forest-100 transition hover:bg-white/5">
          <Plus className="h-4 w-4" /> Inventory
        </button>
        <button type="button" onClick={() => setCustomizeOpen((v) => !v)} className="flex items-center gap-2 rounded-full px-4 py-2 text-sm text-forest-100 transition hover:bg-white/5">
          <Pencil className="h-4 w-4" /> Customize
        </button>
        <button type="button" onClick={save} className="flex items-center gap-2 rounded-full px-4 py-2 text-sm text-forest-100 transition hover:bg-white/5">
          <span className="h-4 w-4" /> {savedFlash ? "Saved" : "Save"}
        </button>
      </div>

      {stats.placed === 0 && !inventoryOpen ? (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="absolute bottom-24 left-1/2 z-40 -translate-x-1/2">
          <button type="button" onClick={() => setInventoryOpen(true)} className="glass-floating rounded-full px-6 py-3 text-sm text-forest-50 transition hover:scale-105">
            Plant your first seed — open inventory
          </button>
        </motion.div>
      ) : null}
    </div>
  );
}

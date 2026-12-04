import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Cloud,
  CloudOff,
  FastForward,
  HardDrive,
  LogIn,
  LogOut,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Shovel,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useFirebaseAuth } from "../../contexts/FirebaseContext";
import { pvzSfx } from "../../games/pvz/audio";
import { fetchCloudPvzSave, writeCloudPvzSave } from "../../games/pvz/cloudSync";
import { PvzEngine, getLevelDef } from "../../games/pvz/engine";
import { renderPvzFrame } from "../../games/pvz/renderer";
import {
  applyRunOutcomeToSave,
  arePvzSavesDifferent,
  hasMeaningfulPvzProgress,
  loadLocalPvzSave,
  mergePvzSaves,
  saveLocalPvzSave,
} from "../../games/pvz/storage";
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  PLANT_CARDS,
  PVZ_LEVELS,
  createDefaultPvzSave,
  type PlantSpeciesId,
  type PvzGameState,
  type PvzSaveData,
} from "../../games/pvz/types";
import { useAppStore } from "../../store/useAppStore";

type SaveSyncState = "local" | "syncing" | "synced" | "error";

interface HudSnapshot {
  status: PvzGameState["status"];
  levelId: number;
  sun: number;
  score: number;
  speedMultiplier: 1 | 2;
  waveIndex: number;
  totalWaves: number;
  selectedCard: PlantSpeciesId | "shovel" | null;
  cooldowns: Record<PlantSpeciesId, number>;
  zombiesDefeatedRun: number;
  sunCollectedRun: number;
  plantsPlacedRun: number;
}

export default function PlantsVsZombiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedStage = Number(searchParams.get("stage")) || 0;

  const { firebaseUser, authReady, signInWithGoogle, signOutUser } = useFirebaseAuth();
  const showToast = useAppStore((s) => s.showToast);

  const arenaRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<PvzEngine | null>(null);
  const hoverCellRef = useRef<{ row: number; col: number } | null>(null);
  const saveRef = useRef<PvzSaveData>(createDefaultPvzSave());
  const initialRequestedStageRef = useRef(requestedStage);
  const onFinishRef = useRef<(result: { won: boolean; state: PvzGameState }) => void>(() => {});

  const [saveData, setSaveData] = useState<PvzSaveData>(() => createDefaultPvzSave());
  const [syncState, setSyncState] = useState<SaveSyncState>("local");
  const [initState, setInitState] = useState<"loading" | "ready" | "error">("loading");
  const [initError, setInitError] = useState<string | null>(null);
  const [sfxMuted, setSfxMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [pseudoFullscreen, setPseudoFullscreen] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const activeFullscreen = isFullscreen || pseudoFullscreen;

  const [conflictModal, setConflictModal] = useState<{
    uid: string;
    local: PvzSaveData;
    cloud: PvzSaveData;
  } | null>(null);

  const [hud, setHud] = useState<HudSnapshot>(() => ({
    status: "playing",
    levelId: 1,
    sun: 250,
    score: 0,
    speedMultiplier: 1,
    waveIndex: 0,
    totalWaves: 4,
    selectedCard: null,
    cooldowns: {
      sunflower: 0,
      twinsunflower: 0,
      peashooter: 0,
      wallnut: 0,
      potatomine: 0,
      firepea: 0,
      snowpea: 0,
      jalapeno: 0,
      cherrybomb: 0,
      repeater: 0,
      melonpult: 0,
    },
    zombiesDefeatedRun: 0,
    sunCollectedRun: 0,
    plantsPlacedRun: 0,
  }));

  saveRef.current = saveData;

  const pushHud = useCallback((st: PvzGameState) => {
    setHud({
      status: st.status,
      levelId: st.levelId,
      sun: st.sun,
      score: st.score,
      speedMultiplier: st.speedMultiplier,
      waveIndex: st.waveIndex,
      totalWaves: st.totalWaves,
      selectedCard: st.selectedCard,
      cooldowns: { ...st.cooldowns },
      zombiesDefeatedRun: st.zombiesDefeatedRun,
      sunCollectedRun: st.sunCollectedRun,
      plantsPlacedRun: st.plantsPlacedRun,
    });
  }, []);

  const persistSave = useCallback(
    async (nextSave: PvzSaveData, uidOverride?: string | null) => {
      // Update in-memory state immediately so Next Stage / card unlocks never read stale state
      saveRef.current = nextSave;
      setSaveData(nextSave);

      const savedLocal = await saveLocalPvzSave(nextSave);
      saveRef.current = savedLocal;
      setSaveData(savedLocal);

      const targetUid = uidOverride !== undefined ? uidOverride : firebaseUser?.uid;
      if (!targetUid) {
        setSyncState("local");
        return;
      }

      setSyncState("syncing");
      try {
        await writeCloudPvzSave(targetUid, savedLocal);
        setSyncState("synced");
      } catch {
        setSyncState("error");
      }
    },
    [firebaseUser?.uid],
  );

  const handleRunFinish = useCallback(
    (result: { won: boolean; state: PvzGameState }) => {
      const prev = saveRef.current;
      const updated = applyRunOutcomeToSave(prev, {
        levelId: result.state.levelId,
        won: result.won,
        score: result.state.score,
        zombiesDefeatedRun: result.state.zombiesDefeatedRun,
        sunCollectedRun: result.state.sunCollectedRun,
        plantsPlacedRun: result.state.plantsPlacedRun,
      });

      const newlyUnlocked = updated.achievements.filter((id) => !prev.achievements.includes(id));
      if (newlyUnlocked.length > 0) {
        showToast("New PvZ achievement unlocked!", "success");
      }
      if (result.won) {
        const lvl = getLevelDef(result.state.levelId);
        showToast(
          lvl.rewardUnlock
            ? `Stage ${lvl.id} Cleared! Unlocked ${lvl.rewardUnlock}`
            : `Stage ${lvl.id} Cleared!`,
          "success",
        );
      }

      void persistSave(updated);
    },
    [persistSave, showToast],
  );

  onFinishRef.current = handleRunFinish;

  // Boot local save and engine on mount (StrictMode-safe via cancelled flag; stage changes use engine.reset)
  useEffect(() => {
    let cancelled = false;

    void loadLocalPvzSave()
      .then((loaded) => {
        if (cancelled) return;
        setSaveData(loaded);
        saveRef.current = loaded;
        setSfxMuted(loaded.soundMuted);
        pvzSfx.setMuted(loaded.soundMuted);

        const reqStage = initialRequestedStageRef.current;
        const reqLevelDef = reqStage >= 1 && reqStage <= PVZ_LEVELS.length ? getLevelDef(reqStage) : null;
        const initialStage =
          reqStage >= 1 &&
          reqStage <= PVZ_LEVELS.length &&
          (reqLevelDef?.freePlay || reqStage <= loaded.highestUnlockedLevel)
            ? reqStage
            : loaded.currentLevel;

        const engine = new PvzEngine(initialStage, (res) => {
          onFinishRef.current(res);
        });
        engineRef.current = engine;
        pushHud(engine.state);
        setInitState("ready");
      })
      .catch((err) => {
        if (cancelled) return;
        setInitError(err instanceof Error ? err.message : "Failed to initialize game storage.");
        setInitState("error");
      });

    return () => {
      cancelled = true;
    };
  }, [pushHud]);

  // Optional Cloud Sync reconciliation when signed in
  const syncCheckedUidRef = useRef<string | null>(null);
  useEffect(() => {
    if (!authReady || initState !== "ready") return;
    if (!firebaseUser) {
      syncCheckedUidRef.current = null;
      setSyncState("local");
      return;
    }
    if (syncCheckedUidRef.current === firebaseUser.uid) return;
    syncCheckedUidRef.current = firebaseUser.uid;

    let active = true;
    setSyncState("syncing");
    void fetchCloudPvzSave(firebaseUser.uid)
      .then(async (cloud) => {
        if (!active) return;
        const local = await loadLocalPvzSave();
        if (!cloud) {
          if (hasMeaningfulPvzProgress(local)) {
            await writeCloudPvzSave(firebaseUser.uid, local);
            setSyncState("synced");
            showToast("Local PvZ progress backed up to your account.", "success");
          } else {
            await writeCloudPvzSave(firebaseUser.uid, local);
            setSyncState("synced");
          }
          return;
        }

        if (!hasMeaningfulPvzProgress(local)) {
          const updatedLocal = await saveLocalPvzSave(cloud);
          setSaveData(updatedLocal);
          saveRef.current = updatedLocal;
          setSyncState("synced");
          return;
        }

        if (arePvzSavesDifferent(local, cloud)) {
          // Pause active gameplay safely while user picks merge option
          if (engineRef.current?.state.status === "playing") {
            engineRef.current.togglePause();
            pushHud(engineRef.current.state);
          }
          setConflictModal({ uid: firebaseUser.uid, local, cloud });
          setSyncState("local");
        } else {
          setSyncState("synced");
        }
      })
      .catch(() => {
        if (active) setSyncState("error");
      });

    return () => {
      active = false;
    };
  }, [authReady, firebaseUser, initState, pushHud, showToast]);

  // Main 60fps simulation & render loop (always reads live engineRef.current)
  useEffect(() => {
    if (initState !== "ready") return;
    const canvas = canvasRef.current;
    if (!canvas || !engineRef.current) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setInitError("2D Canvas rendering context is unavailable in this browser.");
      setInitState("error");
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let hudAccum = 0;

    const frame = (now: number) => {
      rafId = window.requestAnimationFrame(frame);
      const engine = engineRef.current;
      if (!engine) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!document.hidden) {
        engine.update(dt);
        renderPvzFrame(ctx, engine.state, hoverCellRef.current, now * 0.001);
      }

      hudAccum += dt;
      if (hudAccum >= 0.08) {
        hudAccum = 0;
        pushHud(engine.state);
      }
    };

    const onVisibility = () => {
      const engine = engineRef.current;
      if (document.hidden && engine && engine.state.status === "playing") {
        engine.togglePause();
        pushHud(engine.state);
      }
      lastTime = performance.now();
    };

    document.addEventListener("visibilitychange", onVisibility);
    rafId = window.requestAnimationFrame(frame);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.cancelAnimationFrame(rafId);
    };
  }, [initState, pushHud]);

  // Keyboard shortcuts for snappy desktop play
  useEffect(() => {
    if (initState !== "ready") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (conflictModal) return;
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "SELECT", "TEXTAREA"].includes(target.tagName)) return;

      const engine = engineRef.current;
      if (!engine) return;

      if (e.code === "Space") {
        e.preventDefault();
        engine.togglePause();
        pushHud(engine.state);
      } else if (e.key === "Escape") {
        if (engine.state.selectedCard !== null) {
          engine.selectTool(null);
          pushHud(engine.state);
        } else if (pseudoFullscreen) {
          setPseudoFullscreen(false);
        }
      } else if (e.key === "s" || e.key === "S") {
        engine.selectTool("shovel");
        pushHud(engine.state);
      } else if (/^[1-9]$/.test(e.key) || e.key === "0" || e.key === "-") {
        const idx = e.key === "0" ? 9 : e.key === "-" ? 10 : Number(e.key) - 1;
        const card = PLANT_CARDS[idx];
        const currentLvl = getLevelDef(engine.state.levelId);
        if (card && (currentLvl.freePlay || card.unlockLevel <= saveRef.current.highestUnlockedLevel)) {
          engine.selectTool(card.id);
          pushHud(engine.state);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [conflictModal, initState, pseudoFullscreen, pushHud]);

  // Fullscreen state listener + body scroll lock for pseudo-fullscreen fallback
  useEffect(() => {
    const onFsChange = () => {
      const fsActive = Boolean(document.fullscreenElement);
      setIsFullscreen(fsActive);
      if (fsActive) setPseudoFullscreen(false);
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    if (!pseudoFullscreen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [pseudoFullscreen]);

  const toCanvasCoords = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    return {
      x: ((clientX - rect.left) / rect.width) * CANVAS_WIDTH,
      y: ((clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
    };
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pt = toCanvasCoords(e.clientX, e.clientY);
    if (!pt) return;
    const col = Math.floor((pt.x - 165) / 82);
    const row = Math.floor((pt.y - 84) / 84);
    if (row >= 0 && row < 5 && col >= 0 && col < 9) {
      hoverCellRef.current = { row, col };
    } else {
      hoverCellRef.current = null;
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const engine = engineRef.current;
    const pt = toCanvasCoords(e.clientX, e.clientY);
    if (!engine || !pt) return;
    engine.handleCanvasClick(pt.x, pt.y);
    pushHud(engine.state);
  };

  const handleSelectStage = (stageId: number) => {
    const latestSave = saveRef.current;
    const maxUnlocked = Math.max(latestSave.highestUnlockedLevel, saveData.highestUnlockedLevel);
    const targetDef = PVZ_LEVELS.find((l) => l.id === stageId);
    if (!targetDef || (!targetDef.freePlay && stageId > maxUnlocked)) return;
    const engine = engineRef.current;
    if (!engine) return;
    hoverCellRef.current = null;
    engine.reset(stageId);
    pushHud(engine.state);
    setSearchParams({ stage: String(stageId) }, { replace: true });
    // Keep persisted currentLevel within highestUnlockedLevel to satisfy Firestore validation
    const safeCurrent = Math.min(stageId, maxUnlocked);
    void persistSave({ ...latestSave, currentLevel: safeCurrent, updatedAt: Date.now() });
  };

  const toggleFullscreen = async () => {
    const el = arenaRef.current;
    if (!el) return;
    if (pseudoFullscreen) {
      setPseudoFullscreen(false);
      return;
    }
    try {
      if (!document.fullscreenElement) {
        if (typeof el.requestFullscreen === "function") {
          await el.requestFullscreen();
        } else {
          setPseudoFullscreen(true);
        }
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fall back seamlessly to full-viewport mode when browser frame restricts Fullscreen API
      setPseudoFullscreen((prev) => !prev);
    }
  };

  const handleToggleSfx = () => {
    const nextMuted = !sfxMuted;
    setSfxMuted(nextMuted);
    pvzSfx.setMuted(nextMuted);
    void persistSave({ ...saveData, soundMuted: nextMuted, updatedAt: Date.now() });
  };

  const handleSignInToSave = async () => {
    setSigningIn(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Sign-in cancelled or failed.", "error");
    } finally {
      setSigningIn(false);
    }
  };

  const handleRetrySync = async () => {
    if (!firebaseUser) return;
    setSyncState("syncing");
    try {
      await writeCloudPvzSave(firebaseUser.uid, saveData);
      setSyncState("synced");
      showToast("Cloud save synced.", "success");
    } catch {
      setSyncState("error");
      showToast("Could not sync save to cloud.", "error");
    }
  };

  const resolveConflict = async (choice: "merge" | "cloud" | "local") => {
    if (!conflictModal) return;
    const { uid, local, cloud } = conflictModal;
    const chosen =
      choice === "merge" ? mergePvzSaves(local, cloud) : choice === "cloud" ? cloud : local;
    setConflictModal(null);
    await persistSave(chosen, uid);
    if (engineRef.current) {
      engineRef.current.reset(chosen.currentLevel);
      pushHud(engineRef.current.state);
    }
    showToast(
      choice === "merge"
        ? "Merged local & cloud progress!"
        : choice === "cloud"
          ? "Loaded cloud save."
          : "Kept local progress and updated cloud save.",
      "success",
    );
  };

  const activeLevel = getLevelDef(hud.levelId);
  const progressPct = activeLevel.endless
    ? 100
    : Math.min(100, Math.round((hud.waveIndex / Math.max(1, hud.totalWaves)) * 100));

  return (
    <div className="relative min-h-screen overflow-x-clip bg-forest-950 px-4 pb-28 pt-24 md:px-6">
      <div
        ref={arenaRef}
        data-pvz-fullscreen={activeFullscreen ? "true" : undefined}
        className={
          activeFullscreen
            ? "fixed inset-0 z-[9400] flex h-[100dvh] w-screen max-w-none flex-col gap-2 overflow-hidden bg-forest-950 p-2.5 sm:p-3.5"
            : "mx-auto flex max-w-6xl flex-col gap-4"
        }
      >
        {/* Arena Header & Optional Cloud Save Controls */}
        <div
          className={`glass-dark flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-2xl ${
            activeFullscreen ? "px-3.5 py-2" : "gap-3 px-4 py-3"
          }`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/games"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-forest-100 transition hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Games
            </Link>
            <div>
              <h1 className="font-display text-lg text-forest-50 sm:text-xl">
                Plants vs. Zombies
              </h1>
              <p className="text-[11px] text-forest-200/70">
                Stage {activeLevel.id}: {activeLevel.name} · High Score {saveData.highScore.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Save Status Indicator */}
            <div
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium ${
                syncState === "synced"
                  ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-100"
                  : syncState === "syncing"
                    ? "border-amber-300/40 bg-amber-500/15 text-amber-100"
                    : syncState === "error"
                      ? "border-rose-400/45 bg-rose-500/15 text-rose-100"
                      : "border-white/15 bg-white/5 text-forest-100/80"
              }`}
            >
              {syncState === "synced" ? (
                <>
                  <Cloud className="h-3.5 w-3.5 text-emerald-300" />
                  <span>Synced</span>
                </>
              ) : syncState === "syncing" ? (
                <>
                  <RefreshCw className="h-3.5 w-3.5 animate-spin text-amber-200" />
                  <span>Syncing…</span>
                </>
              ) : syncState === "error" ? (
                <button
                  type="button"
                  onClick={() => void handleRetrySync()}
                  className="inline-flex items-center gap-1.5"
                >
                  <CloudOff className="h-3.5 w-3.5 text-rose-300" />
                  <span>Sync Failed · Retry</span>
                </button>
              ) : (
                <>
                  <HardDrive className="h-3.5 w-3.5 text-emerald-200/80" />
                  <span>Saved Locally</span>
                </>
              )}
            </div>

            {/* Optional Sign in to Save (Strictly Game-Scoped) */}
            {firebaseUser ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-forest-100">
                <span className="max-w-[140px] truncate text-[11px]">
                  {firebaseUser.displayName || firebaseUser.email}
                </span>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  aria-label="Sign out of cloud save"
                  className="rounded-full p-1 text-forest-200/70 transition hover:bg-white/10 hover:text-white"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={signingIn}
                onClick={() => void handleSignInToSave()}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-400/40 bg-emerald-800/75 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-emerald-700 disabled:opacity-60"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>{signingIn ? "Connecting…" : "Sign in to Save"}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleToggleSfx}
              aria-label={sfxMuted ? "Unmute game SFX" : "Mute game SFX"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-forest-100 transition hover:bg-white/10"
            >
              {sfxMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              aria-label={activeFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-forest-100 transition hover:bg-white/10"
            >
              {activeFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Stage Selector & Live Game Action Controls */}
        <div
          className={`glass flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-2xl border-emerald-300/15 ${
            activeFullscreen ? "px-3 py-1.5" : "gap-2.5 px-3.5 py-2"
          }`}
        >
          <div className="eden-scroll-strip flex max-w-full items-center gap-1.5 overflow-x-auto">
            {PVZ_LEVELS.map((lvl) => {
              const unlocked = Boolean(lvl.freePlay) || lvl.id <= saveData.highestUnlockedLevel;
              const active = hud.levelId === lvl.id;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => handleSelectStage(lvl.id)}
                  className={`whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? lvl.freePlay
                        ? "border-gold/60 bg-gold/20 text-amber-100"
                        : "border-emerald-300/60 bg-emerald-600/35 text-white"
                      : unlocked
                        ? lvl.freePlay
                          ? "border-gold/30 bg-gold/10 text-amber-200/90 hover:border-gold/55"
                          : "border-white/10 bg-black/25 text-forest-100/80 hover:border-emerald-300/35"
                        : "cursor-not-allowed border-white/5 bg-black/15 text-forest-200/35"
                  }`}
                >
                  {lvl.endless ? "Endless · Free" : `Stage ${lvl.id}`}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-black/25 px-3 py-1 text-xs sm:flex">
              <span className="text-forest-200/70">Score</span>
              <span className="font-mono font-semibold text-gold tabular-nums">
                {hud.score.toLocaleString()}
              </span>
              {!activeLevel.endless ? (
                <>
                  <span className="text-white/20">|</span>
                  <span className="text-forest-200/70">Progress</span>
                  <span className="font-mono text-emerald-200 tabular-nums">{progressPct}%</span>
                </>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => {
                if (!engineRef.current) return;
                const next = hud.speedMultiplier === 1 ? 2 : 1;
                engineRef.current.setSpeed(next);
                pushHud(engineRef.current.state);
              }}
              className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                hud.speedMultiplier === 2
                  ? "border-amber-300/55 bg-amber-500/20 text-amber-100"
                  : "border-white/15 bg-white/5 text-forest-100/85 hover:bg-white/10"
              }`}
            >
              <FastForward className="h-3.5 w-3.5" />
              <span>{hud.speedMultiplier}x</span>
            </button>

            <button
              type="button"
              onClick={() => {
                engineRef.current?.togglePause();
                if (engineRef.current) pushHud(engineRef.current.state);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-forest-100 transition hover:bg-white/10"
            >
              {hud.status === "paused" ? (
                <>
                  <Play className="h-3.5 w-3.5" /> Resume
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" /> Pause
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                hoverCellRef.current = null;
                engineRef.current?.reset(hud.levelId);
                if (engineRef.current) pushHud(engineRef.current.state);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-forest-100 transition hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Restart
            </button>
          </div>
        </div>

        {/* Seed Packet Tray & Shovel Tool */}
        <div
          className={`glass-dark flex shrink-0 items-center justify-between gap-2 rounded-2xl border-emerald-300/15 ${
            activeFullscreen ? "px-2.5 py-1.5" : "flex-wrap px-3 py-2"
          }`}
        >
          <div
            className={
              activeFullscreen
                ? "eden-scroll-strip flex flex-1 items-center gap-1.5 overflow-x-auto md:flex-wrap"
                : "flex flex-1 flex-wrap items-center gap-1.5"
            }
          >
            <div className="mr-0.5 flex items-center gap-1.5 rounded-xl border border-amber-300/35 bg-amber-500/15 px-3 py-1.5 text-amber-100">
              <Sun className="h-4 w-4 text-amber-300" />
              <span className="font-mono text-base font-bold tabular-nums">{hud.sun}</span>
            </div>

            {PLANT_CARDS.map((card, idx) => {
              const unlocked = Boolean(activeLevel.freePlay) || card.unlockLevel <= saveData.highestUnlockedLevel;
              const cd = hud.cooldowns[card.id] ?? 0;
              const affordable = hud.sun >= card.cost;
              const ready = unlocked && cd <= 0.01 && affordable && hud.status === "playing";
              const selected = hud.selectedCard === card.id;
              const cdPct = unlocked && card.cooldownSec > 0 ? Math.min(100, (cd / card.cooldownSec) * 100) : 0;
              const keyHint = idx < 9 ? String(idx + 1) : idx === 9 ? "0" : "-";

              return (
                <button
                  key={card.id}
                  type="button"
                  disabled={!ready && !selected}
                  onClick={() => {
                    engineRef.current?.selectTool(card.id);
                    if (engineRef.current) pushHud(engineRef.current.state);
                  }}
                  title={
                    unlocked
                      ? `${card.name} (${card.cost} Sun) — ${card.summary} [Key ${keyHint}]`
                      : `Unlocks at Stage ${card.unlockLevel} (Also free in Endless Mode)`
                  }
                  className={`relative shrink-0 overflow-hidden rounded-xl border px-2.5 py-1.5 text-left transition ${
                    selected
                      ? "border-emerald-300 bg-emerald-600/40 ring-2 ring-emerald-300/50"
                      : ready
                        ? "border-white/15 bg-black/35 hover:border-emerald-300/50"
                        : "cursor-not-allowed border-white/10 bg-black/30 opacity-50"
                  }`}
                >
                  {cdPct > 0 ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 bg-black/65"
                      style={{ height: `${cdPct}%` }}
                    />
                  ) : null}
                  <div className="relative flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: card.accentColor }}
                    />
                    <div>
                      <p className="text-[11px] font-semibold leading-tight text-forest-50">
                        {card.name}
                      </p>
                      <p className="font-mono text-[10px] text-amber-200 tabular-nums">
                        {unlocked ? `${card.cost} Sun` : `Stage ${card.unlockLevel}`}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              engineRef.current?.selectTool("shovel");
              if (engineRef.current) pushHud(engineRef.current.state);
            }}
            title="Dig up a plant [Key S]"
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
              hud.selectedCard === "shovel"
                ? "border-rose-400 bg-rose-500/25 text-rose-100 ring-2 ring-rose-400/40"
                : "border-white/15 bg-black/30 text-forest-100 hover:border-white/30"
            }`}
          >
            <Shovel className="h-4 w-4 text-rose-200" />
            <span>Shovel</span>
          </button>
        </div>

        {/* Interactive Game Arena Canvas */}
        <div
          className={
            activeFullscreen
              ? "relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-black/50 shadow-2xl"
              : "relative overflow-hidden rounded-3xl border border-white/15 bg-forest-900 shadow-2xl"
          }
          style={activeFullscreen ? { containerType: "size" } : undefined}
        >
          {initState === "loading" ? (
            <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-3 bg-forest-950/90 text-forest-100">
              <RefreshCw className="h-7 w-7 animate-spin text-emerald-300" />
              <p className="font-serif text-lg">Preparing lawn defenses…</p>
            </div>
          ) : initState === "error" ? (
            <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-4 p-8 text-center">
              <AlertTriangle className="h-10 w-10 text-amber-300" />
              <h2 className="font-display text-2xl text-forest-50">Unable to Initialize Game Canvas</h2>
              <p className="max-w-md font-serif text-base text-forest-100/75">
                {initError || "Your browser blocked the 2D canvas or local IndexedDB storage."}
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="glass-floating rounded-full px-6 py-2.5 text-xs font-semibold tracking-wider uppercase text-white"
              >
                Reload Game
              </button>
            </div>
          ) : (
            <div
              className={
                activeFullscreen
                  ? "relative select-none overflow-hidden rounded-2xl"
                  : "relative aspect-[16/9] w-full select-none"
              }
              style={
                activeFullscreen
                  ? {
                      width: "min(100cqw, calc(100cqh * 16 / 9))",
                      height: "min(100cqh, calc(100cqw * 9 / 16))",
                    }
                  : undefined
              }
            >
              <canvas
                ref={canvasRef}
                width={CANVAS_WIDTH}
                height={CANVAS_HEIGHT}
                onPointerMove={handleCanvasPointerMove}
                onPointerLeave={() => {
                  hoverCellRef.current = null;
                }}
                onClick={handleCanvasClick}
                onContextMenu={(e) => {
                  e.preventDefault();
                  engineRef.current?.selectTool(null);
                  if (engineRef.current) pushHud(engineRef.current.state);
                }}
                className="h-full w-full cursor-pointer touch-none"
              />

              {/* Pause Overlay */}
              {hud.status === "paused" ? (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/65 backdrop-blur-sm">
                  <p className="eyebrow text-emerald-200/80">Game Paused</p>
                  <h2 className="mt-2 font-display text-4xl text-white">Take a Breath</h2>
                  <p className="mt-2 font-serif text-lg text-forest-100/80">
                    Press Space or Resume to continue defending the lawn.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      engineRef.current?.togglePause();
                      if (engineRef.current) pushHud(engineRef.current.state);
                    }}
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/50 bg-emerald-700 px-7 py-3 text-xs font-semibold tracking-wider uppercase text-white transition hover:bg-emerald-600"
                  >
                    <Play className="h-4 w-4 fill-current" /> Resume Match
                  </button>
                </div>
              ) : null}

              {/* Victory Overlay */}
              {hud.status === "won" ? (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/70 p-6 text-center backdrop-blur-sm">
                  <CheckCircle2 className="h-12 w-12 text-emerald-300" />
                  <p className="eyebrow mt-3 text-emerald-200">Lawn Secured</p>
                  <h2 className="mt-1 font-display text-4xl text-white">Stage {hud.levelId} Complete!</h2>
                  <p className="mt-2 max-w-md font-serif text-lg text-forest-100/85">
                    Final Score: <span className="font-semibold text-gold">{hud.score.toLocaleString()}</span> ·{" "}
                    Zombies Defeated: {hud.zombiesDefeatedRun}
                  </p>
                  {activeLevel.rewardUnlock ? (
                    <p className="mt-2 rounded-full border border-gold/40 bg-gold/15 px-4 py-1 text-xs font-medium text-gold">
                      Unlocked: {activeLevel.rewardUnlock}
                    </p>
                  ) : null}
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    {hud.levelId < PVZ_LEVELS.length ? (
                      <button
                        type="button"
                        onClick={() => handleSelectStage(hud.levelId + 1)}
                        className="inline-flex items-center gap-2 rounded-full border border-emerald-300/50 bg-emerald-700 px-7 py-3 text-xs font-semibold tracking-wider uppercase text-white transition hover:bg-emerald-600"
                      >
                        <Play className="h-4 w-4 fill-current" /> Next Stage
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => {
                        hoverCellRef.current = null;
                        engineRef.current?.reset(hud.levelId);
                        if (engineRef.current) pushHud(engineRef.current.state);
                      }}
                      className="glass rounded-full px-6 py-3 text-xs font-medium tracking-wider uppercase text-white"
                    >
                      Replay Stage
                    </button>
                  </div>
                </div>
              ) : null}

              {/* Defeat Overlay */}
              {hud.status === "lost" ? (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/75 p-6 text-center backdrop-blur-sm">
                  <AlertTriangle className="h-12 w-12 text-rose-400" />
                  <p className="eyebrow mt-3 text-rose-200">Defense Breached</p>
                  <h2 className="mt-1 font-display text-4xl text-white">The Zombies Reached Eden!</h2>
                  <p className="mt-2 font-serif text-lg text-forest-100/80">
                    Score: {hud.score.toLocaleString()} · Zombies Defeated: {hud.zombiesDefeatedRun}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      hoverCellRef.current = null;
                      engineRef.current?.reset(hud.levelId);
                      if (engineRef.current) pushHud(engineRef.current.state);
                    }}
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-rose-300/50 bg-rose-700 px-7 py-3 text-xs font-semibold tracking-wider uppercase text-white transition hover:bg-rose-600"
                  >
                    <RotateCcw className="h-4 w-4" /> Try Again
                  </button>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Helpful Controls Legend */}
        {!activeFullscreen ? (
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-forest-200/65">
            <span>
              Controls: Select a plant card once (keys 1–9, 0, -) to plant multiple tiles · Click Sun orbs anytime to collect (+50 sky / +100 Sunflower) · Right-click, Esc, or click the selected card to deselect · Press S for Shovel.
            </span>
            <span>Original browser-native Plants vs. Zombies engine</span>
          </div>
        ) : null}
      </div>

      {/* Explicit Save Conflict / Merge Dialog */}
      {conflictModal ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resolve Cloud and Local Save Conflict"
          className="fixed inset-0 z-[9500] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <div className="glass-dark w-full max-w-lg rounded-3xl p-6 shadow-2xl">
            <p className="eyebrow text-[10px] text-amber-200">Cloud Save Found</p>
            <h2 className="mt-2 font-display text-2xl text-forest-50">
              Choose How to Sync Your Progress
            </h2>
            <p className="mt-2 font-serif text-base text-forest-100/80">
              We found existing Plants vs. Zombies progress in both this browser and your cloud account.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-black/30 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-200">
                  This Device (Local)
                </p>
                <p className="mt-1.5 text-xs text-forest-100/80">
                  Unlocked: Stage {conflictModal.local.highestUnlockedLevel}
                  <br />
                  High Score: {conflictModal.local.highScore.toLocaleString()}
                  <br />
                  Zombies: {conflictModal.local.totalZombiesDefeated.toLocaleString()}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/30 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                  Cloud Account
                </p>
                <p className="mt-1.5 text-xs text-forest-100/80">
                  Unlocked: Stage {conflictModal.cloud.highestUnlockedLevel}
                  <br />
                  High Score: {conflictModal.cloud.highScore.toLocaleString()}
                  <br />
                  Zombies: {conflictModal.cloud.totalZombiesDefeated.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => void resolveConflict("merge")}
                className="w-full rounded-2xl border border-emerald-300/50 bg-emerald-700 px-4 py-3 text-xs font-semibold tracking-wider uppercase text-white transition hover:bg-emerald-600"
              >
                Merge Best Progress (Recommended)
              </button>
              <div className="grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => void resolveConflict("cloud")}
                  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-forest-100 transition hover:bg-white/10"
                >
                  Keep Cloud Save
                </button>
                <button
                  type="button"
                  onClick={() => void resolveConflict("local")}
                  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-forest-100 transition hover:bg-white/10"
                >
                  Keep Local Save
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

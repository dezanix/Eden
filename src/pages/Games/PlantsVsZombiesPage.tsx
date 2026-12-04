import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  FastForward,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Shovel,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";
import { pvzSfx } from "../../games/pvz/audio";
import { PvzEngine, getLevelDef } from "../../games/pvz/engine";
import { renderPvzFrame } from "../../games/pvz/renderer";
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  PLANT_CARDS,
  PVZ_LEVELS,
  type PlantSpeciesId,
  type PvzGameState,
} from "../../games/pvz/types";
import { useAppStore } from "../../store/useAppStore";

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
  const requestedStage = Number(searchParams.get("stage")) || 1;
  const initialStage =
    requestedStage >= 1 && requestedStage <= PVZ_LEVELS.length ? requestedStage : 1;

  const showToast = useAppStore((s) => s.showToast);

  const arenaRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<PvzEngine | null>(null);
  const hoverCellRef = useRef<{ row: number; col: number } | null>(null);
  const initialRequestedStageRef = useRef(initialStage);
  const onFinishRef = useRef<(result: { won: boolean; state: PvzGameState }) => void>(() => {});

  const [sessionBestScore, setSessionBestScore] = useState(0);
  const [canvasError, setCanvasError] = useState<string | null>(null);
  const [sfxMuted, setSfxMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [pseudoFullscreen, setPseudoFullscreen] = useState(false);
  const activeFullscreen = isFullscreen || pseudoFullscreen;

  const [hud, setHud] = useState<HudSnapshot>(() => ({
    status: "playing",
    levelId: initialStage,
    sun: getLevelDef(initialStage).startingSun,
    score: 0,
    speedMultiplier: 1,
    waveIndex: 0,
    totalWaves: getLevelDef(initialStage).waves.length,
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

  const handleRunFinish = useCallback(
    (result: { won: boolean; state: PvzGameState }) => {
      setSessionBestScore((prev) => Math.max(prev, result.state.score));
      if (result.won) {
        const lvl = getLevelDef(result.state.levelId);
        showToast(`Stage ${lvl.id} Cleared!`, "success");
      }
    },
    [showToast],
  );

  onFinishRef.current = handleRunFinish;

  // Boot game engine and 60fps simulation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setCanvasError("2D Canvas rendering context is unavailable in this browser.");
      return;
    }

    const engine = new PvzEngine(initialRequestedStageRef.current, (res) => {
      onFinishRef.current(res);
    });
    engineRef.current = engine;
    pushHud(engine.state);

    let rafId = 0;
    let lastTime = performance.now();
    let hudAccum = 0;

    const frame = (now: number) => {
      rafId = window.requestAnimationFrame(frame);
      const currentEngine = engineRef.current;
      if (!currentEngine) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!document.hidden) {
        currentEngine.update(dt);
        renderPvzFrame(ctx, currentEngine.state, hoverCellRef.current, now * 0.001);
      }

      hudAccum += dt;
      if (hudAccum >= 0.08) {
        hudAccum = 0;
        pushHud(currentEngine.state);
      }
    };

    const onVisibility = () => {
      const currentEngine = engineRef.current;
      if (document.hidden && currentEngine && currentEngine.state.status === "playing") {
        currentEngine.togglePause();
        pushHud(currentEngine.state);
      }
      lastTime = performance.now();
    };

    document.addEventListener("visibilitychange", onVisibility);
    rafId = window.requestAnimationFrame(frame);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.cancelAnimationFrame(rafId);
    };
  }, [pushHud]);

  // Keyboard shortcuts for snappy desktop play
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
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
        if (card) {
          engine.selectTool(card.id);
          pushHud(engine.state);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pseudoFullscreen, pushHud]);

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
    const targetDef = PVZ_LEVELS.find((l) => l.id === stageId);
    if (!targetDef) return;
    const engine = engineRef.current;
    if (!engine) return;
    hoverCellRef.current = null;
    engine.reset(stageId);
    pushHud(engine.state);
    setSearchParams({ stage: String(stageId) }, { replace: true });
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
        {/* Arena Header */}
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
                Stage {activeLevel.id}: {activeLevel.name}
                {sessionBestScore > 0 ? ` · Session Best ${sessionBestScore.toLocaleString()}` : ""}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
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
              const active = hud.levelId === lvl.id;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => handleSelectStage(lvl.id)}
                  className={`whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? lvl.freePlay
                        ? "border-gold/60 bg-gold/20 text-amber-100"
                        : "border-emerald-300/60 bg-emerald-600/35 text-white"
                      : lvl.freePlay
                        ? "border-gold/30 bg-gold/10 text-amber-200/90 hover:border-gold/55"
                        : "border-white/10 bg-black/25 text-forest-100/80 hover:border-emerald-300/35"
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
              const cd = hud.cooldowns[card.id] ?? 0;
              const affordable = hud.sun >= card.cost;
              const ready = cd <= 0.01 && affordable && hud.status === "playing";
              const selected = hud.selectedCard === card.id;
              const cdPct = card.cooldownSec > 0 ? Math.min(100, (cd / card.cooldownSec) * 100) : 0;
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
                  title={`${card.name} (${card.cost} Sun) — ${card.summary} [Key ${keyHint}]`}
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
                        {card.cost} Sun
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
          {canvasError ? (
            <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-4 p-8 text-center">
              <AlertTriangle className="h-10 w-10 text-amber-300" />
              <h2 className="font-display text-2xl text-forest-50">Unable to Initialize Game Canvas</h2>
              <p className="max-w-md font-serif text-base text-forest-100/75">{canvasError}</p>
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
    </div>
  );
}

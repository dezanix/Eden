import { useEffect, useRef, useState } from "react";
import type { PointerEvent, WheelEvent } from "react";
import { useAppStore } from "../../store/useAppStore";
import { PLANTS } from "../../data/plants";
import type { Camera, ObjectType, PlacedObject, PlantState } from "../../types";

export interface PlaceableItem {
  key: string;
  type: ObjectType;
  speciesId?: string;
  name: string;
}

interface GardenCanvasProps {
  camera: Camera;
  onCameraChange: (camera: Camera) => void;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  placementItem: PlaceableItem | null;
}

const PLANT_DRAW_TYPE: Record<string, ObjectType> = {
  "lumina-moss": "herb",
  "verdigris-foxglove": "flower",
  "whispering-birch": "tree",
  "ember-root": "flower",
};

const PLANT_TYPES: ObjectType[] = ["flower", "tree", "bush", "herb"];

function withAlpha(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function drawFlower(ctx: CanvasRenderingContext2D, def?: PlantState) {
  const petal = def?.petal ?? "#57a376";
  const stem = def?.stem ?? "#176b4d";
  ctx.strokeStyle = stem;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(2, -12, 0, -22);
  ctx.stroke();
  ctx.fillStyle = petal;
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2;
    ctx.save();
    ctx.translate(Math.cos(a) * 5.5, Math.sin(a) * 5.5 - 8);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.ellipse(0, -4, 5, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, -8, 4, 0, Math.PI * 2);
  ctx.fillStyle = "#c7b77a";
  ctx.fill();
}

function drawTree(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#5c7157";
  ctx.fillRect(-2.5, -8, 5, 10);
  ctx.fillStyle = "#3e8b65";
  ctx.beginPath();
  ctx.arc(-9, -16, 7, 0, Math.PI * 2);
  ctx.arc(9, -16, 7, 0, Math.PI * 2);
  ctx.arc(0, -24, 9, 0, Math.PI * 2);
  ctx.fill();
}

function drawBush(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#2f7150";
  ctx.beginPath();
  ctx.arc(0, -6, 8, 0, Math.PI * 2);
  ctx.arc(8, -4, 6, 0, Math.PI * 2);
  ctx.arc(-8, -4, 6, 0, Math.PI * 2);
  ctx.fill();
}

function drawHerb(ctx: CanvasRenderingContext2D, o: PlacedObject) {
  const def = Object.values(PLANTS).find((p) => p.id === o.speciesId);
  ctx.strokeStyle = def?.stem ?? "#176b4d";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(1, -10, 0, -16);
  ctx.stroke();
  ctx.fillStyle = def?.leaf ?? "#3e8b65";
  for (let i = 0; i < 3; i += 1) {
    const a = -0.6 + i * 0.4;
    ctx.save();
    ctx.translate(Math.cos(a) * 3, Math.sin(a) * 3 - 9);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.ellipse(0, -3, 2.6, 1.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawRock(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#7d9478";
  ctx.beginPath();
  ctx.arc(0, -6, 8, 0, Math.PI * 2);
  ctx.fill();
}

function drawPond(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#7fb8c9";
  ctx.beginPath();
  ctx.ellipse(0, -6, 15, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.beginPath();
  ctx.ellipse(-4, -8, 8, 4, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawLantern(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#3a332a";
  ctx.fillRect(-1.6, -12, 3.2, 12);
  const glow = ctx.createRadialGradient(0, -14, 0, 0, -14, 12);
  glow.addColorStop(0, "rgba(255,214,140,0.95)");
  glow.addColorStop(1, "rgba(255,214,140,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -14, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffe9b8";
  ctx.beginPath();
  ctx.arc(0, -14, 3, 0, Math.PI * 2);
  ctx.fill();
}

function drawFence(ctx: CanvasRenderingContext2D) {
  ctx.strokeStyle = "#8a7a5c";
  ctx.lineWidth = 1.6;
  for (let i = -2; i <= 2; i += 1) {
    const y = -8 + i * 8;
    ctx.beginPath();
    ctx.moveTo(-14, y);
    ctx.lineTo(14, y);
    ctx.stroke();
  }
}

function drawBench(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#8a6f4d";
  ctx.fillRect(-9, -3, 18, 2.4);
  ctx.fillRect(-9, -7, 3, 7);
  ctx.fillRect(6, -7, 3, 7);
}

function drawPath(ctx: CanvasRenderingContext2D, o: PlacedObject) {
  ctx.save();
  ctx.translate(0, 0);
  ctx.rotate((o.rotation * Math.PI) / 180);
  ctx.fillStyle = "#b9a583";
  ctx.beginPath();
  ctx.roundRect(-6, -3, 12, 6, 3);
  ctx.fill();
  ctx.restore();
}

function drawObject(ctx: CanvasRenderingContext2D, o: PlacedObject, def?: PlantState) {
  const type = o.speciesId && PLANT_DRAW_TYPE[o.speciesId] ? PLANT_DRAW_TYPE[o.speciesId] : o.type;
  ctx.save();
  ctx.translate(o.x, o.y);
  ctx.rotate((o.rotation * Math.PI) / 180);
  ctx.scale(o.scale, o.scale);
  switch (type) {
    case "flower":
      drawFlower(ctx, def);
      break;
    case "tree":
      drawTree(ctx);
      break;
    case "bush":
      drawBush(ctx);
      break;
    case "herb":
      drawHerb(ctx, o);
      break;
    case "rock":
      drawRock(ctx);
      break;
    case "pond":
      drawPond(ctx);
      break;
    case "lantern":
      drawLantern(ctx);
      break;
    case "fence":
      drawFence(ctx);
      break;
    case "bench":
      drawBench(ctx);
      break;
    case "path":
      drawPath(ctx, o);
      break;
    default:
      break;
  }
  ctx.restore();
}

export default function GardenCanvas({ camera, onCameraChange, selectedId, onSelect, placementItem }: GardenCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef<{ id: string; baseX: number; baseY: number; grabX: number; grabY: number } | null>(null);
  const lastPtRef = useRef({ x: 0, y: 0 });
  const [liveDrag, setLiveDrag] = useState<{ id: string; x: number; y: number } | null>(null);

  const env = useAppStore((s) => s.env);
  const objects = useAppStore((s) => s.objects);
  const tool = useAppStore((s) => s.tool);
  const placeObject = useAppStore((s) => s.placeObject);
  const plantSeed = useAppStore((s) => s.plantSeed);
  const removeObjects = useAppStore((s) => s.removeObjects);
  const updateObject = useAppStore((s) => s.updateObject);

  const draw = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, env.skyTop);
    sky.addColorStop(1, env.skyBottom);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    const sunX = w * 0.72;
    const sunY = h * 0.16;
    const sunR = Math.min(w, h) * 0.085;
    const glow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunR * 3.2);
    glow.addColorStop(0, env.sun);
    glow.addColorStop(0.3, withAlpha(env.sun, 0.35));
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(sunX - sunR * 3.2, sunY - sunR * 3.2, sunR * 6.4, sunR * 6.4);
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(env.sun, 0.95);
    ctx.fill();
    const horizon = h * 0.46;
    ctx.fillStyle = withAlpha(env.ground, 0.55);
    ctx.beginPath();
    ctx.moveTo(0, horizon + 10);
    ctx.bezierCurveTo(w * 0.25, horizon - 30, w * 0.45, horizon + 40, w * 0.7, horizon - 10);
    ctx.bezierCurveTo(w * 0.85, horizon - 40, w * 1.15, horizon + 20, w, horizon + 5);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    const ground = ctx.createLinearGradient(0, horizon, 0, h);
    ground.addColorStop(0, env.ground);
    ground.addColorStop(1, withAlpha(env.ground, 0.7));
    ctx.fillStyle = ground;
    ctx.fillRect(0, horizon, w, h - horizon);
    ctx.fillStyle = env.fog;
    ctx.fillRect(0, 0, w, h);

    const sorted = [...objects].sort((a, b) => a.layer - b.layer);
    for (const o of sorted) {
      const def = o.speciesId ? PLANTS.find((p) => p.id === o.speciesId) : undefined;
      const sx = (o.x - camera.x) * camera.scale + w / 2;
      const sy = (camera.y - o.y) * camera.scale + h / 2;
      if (sx < -60 || sx > w + 60 || sy < -60 || sy > h + 60) continue;
      if (liveDrag?.id === o.id) {
        ctx.save();
        ctx.globalAlpha = 0.85;
        ctx.translate(liveDrag.x, liveDrag.y);
        ctx.rotate((o.rotation * Math.PI) / 180);
        ctx.scale(o.scale, o.scale);
        if (o.speciesId && PLANT_DRAW_TYPE[o.speciesId]) {
          const d = PLANTS.find((p) => p.id === o.speciesId);
          drawFlower(ctx, d);
        }
        ctx.restore();
        continue;
      }
      drawObject(ctx, o, def);
      if (o.id === selectedId) {
        ctx.save();
        ctx.strokeStyle = "rgba(199,183,122,0.9)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.arc(sx, sy, 14 * o.scale, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }
  };

  const drawRef = useRef(draw);
  drawRef.current = draw;

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const render = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawRef.current();
    };
    const ro = new ResizeObserver(render);
    ro.observe(container);
    render();
    return () => ro.disconnect();
  }, [env, objects, camera, selectedId, liveDrag]);

  useEffect(() => {
    let raf = 0;
    let dirty = true;
    const loop = () => {
      if (dirty) {
        dirty = false;
        drawRef.current();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const getSize = () => ({
    w: containerRef.current?.clientWidth ?? 800,
    h: containerRef.current?.clientHeight ?? 600,
  });

  const toWorld = (pt: { x: number; y: number }) => {
    const { w, h } = getSize();
    return {
      x: camera.x + (pt.x - w / 2) / camera.scale,
      y: camera.y - (pt.y - h / 2) / camera.scale,
    };
  };

  const getPos = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const hitTest = (pt: { x: number; y: number }) => {
    const { w, h } = getSize();
    const cam = camera;
    let hit: PlacedObject | null = null;
    const sorted = [...objects].sort((a, b) => b.layer - a.layer);
    for (const o of sorted) {
      const sx = (o.x - cam.x) * cam.scale + w / 2;
      const sy = (cam.y - o.y) * cam.scale + h / 2;
      const dx = pt.x - sx;
      const dy = pt.y - sy;
      const r = 14 * o.scale;
      if (dx * dx + dy * dy <= r * r) {
        hit = o;
        break;
      }
    }
    return hit;
  };

  const onPointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return;
    const pt = getPos(e);
    lastPtRef.current = pt;
    const world = toWorld(pt);

    if (placementItem && (tool === "plant" || tool === "decorate")) {
      const obj: PlacedObject = {
        id: crypto.randomUUID(),
        type: placementItem.type,
        speciesId: placementItem.speciesId,
        x: Math.max(0, Math.min(100, world.x)),
        y: Math.max(0, Math.min(100, world.y)),
        rotation: Math.random() * 24 - 12,
        scale: 1,
        layer: objects.reduce((m, o) => Math.max(m, o.layer), 0) + 1,
      };
      placeObject(obj);
      if (obj.speciesId && PLANT_TYPES.includes(obj.type)) {
        const def = PLANTS.find((p) => p.id === obj.speciesId);
        plantSeed(obj.speciesId, def?.growthDurationMs ?? 86_400_000);
      }
      return;
    }

    const hit = hitTest(pt);
    if (e.pointerType === "mouse") e.currentTarget.setPointerCapture?.(e.pointerId);

    if (tool === "erase") {
      if (hit) {
        removeObjects([hit.id]);
        onSelect(null);
      }
      return;
    }
    if (tool === "select") {
      onSelect(hit ? hit.id : null);
      return;
    }
    if (tool === "move") {
      if (hit) {
        dragRef.current = { id: hit.id, baseX: hit.x, baseY: hit.y, grabX: world.x, grabY: world.y };
        onSelect(hit.id);
      }
    }
  };

  const onPointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    const pt = getPos(e);
    lastPtRef.current = pt;
    if (dragRef.current) {
      const world = toWorld(pt);
      const { id, baseX, baseY, grabX, grabY } = dragRef.current;
      const nextX = world.x - (baseX - grabX);
      const nextY = world.y - (baseY - grabY);
      setLiveDrag({ id, x: nextX, y: nextY });
    }
  };

  const onPointerUp = (e: PointerEvent<HTMLCanvasElement>) => {
    if (dragRef.current) {
      const world = toWorld({ x: e.clientX - canvasRef.current!.getBoundingClientRect().left, y: e.clientY - canvasRef.current!.getBoundingClientRect().top });
      const { id, baseX, baseY, grabX, grabY } = dragRef.current;
      updateObject(id, { x: world.x - (baseX - grabX), y: world.y - (baseY - grabY) });
      dragRef.current = null;
      setLiveDrag(null);
      return;
    }
  };

  const onWheel = (e: WheelEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const pt = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    const factor = e.deltaY < 0 ? 1.1 : 0.9;
    const newScale = Math.max(0.2, Math.min(6, camera.scale * factor));
    const { w, h } = getSize();
    const wx = camera.x + (pt.x - w / 2) / camera.scale;
    const wy = camera.y - (pt.y - h / 2) / camera.scale;
    onCameraChange({
      scale: newScale,
      x: wx - (pt.x - w / 2) / newScale,
      y: wy + (pt.y - h / 2) / newScale,
    });
  };

  return (
    <div ref={containerRef} className="absolute inset-0 h-full w-full">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full touch-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
      />
    </div>
  );
}

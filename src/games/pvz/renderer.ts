import { cellCenter, getLevelDef } from "./engine";
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  CELL_H,
  CELL_W,
  GRID_COLS,
  GRID_ROWS,
  LAWN_LEFT,
  LAWN_RIGHT,
  LAWN_TOP,
  PLANT_CARDS,
  type PlantSpeciesId,
  type PvzGameState,
  type ZombieEntity,
} from "./types";

function drawLeaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  angle: number,
  fill: string,
  stroke?: string,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  ctx.restore();
}

function drawSunflowerHead(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number, time: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  const rot = Math.sin(time * 1.4 + cx * 0.05) * 0.08;
  for (let i = 0; i < 12; i += 1) {
    const a = rot + (i / 12) * Math.PI * 2;
    drawLeaf(
      ctx,
      Math.cos(a) * 18,
      Math.sin(a) * 18,
      9.5,
      4.8,
      a,
      i % 2 === 0 ? "#fbbf24" : "#f59e0b",
      "#b45309",
    );
  }
  ctx.fillStyle = "#713f12";
  ctx.beginPath();
  ctx.arc(0, 0, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fef08a";
  ctx.beginPath();
  ctx.arc(-4.5, -3, 2, 0, Math.PI * 2);
  ctx.arc(4.5, -3, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#fef08a";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, 1, 5, 0.25, Math.PI - 0.25);
  ctx.stroke();
  ctx.restore();
}

function drawPlantSprite(
  ctx: CanvasRenderingContext2D,
  species: PlantSpeciesId,
  x: number,
  y: number,
  time: number,
  opts: {
    hpRatio?: number;
    recoil?: number;
    hurtFlash?: number;
    armed?: boolean;
    fuseTimer?: number;
    birthAnim?: number;
    alpha?: number;
  } = {},
) {
  const {
    hpRatio = 1,
    recoil = 0,
    hurtFlash = 0,
    armed = true,
    fuseTimer = 0.85,
    birthAnim = 0,
    alpha = 1,
  } = opts;

  ctx.save();
  ctx.globalAlpha = alpha;
  const bob = Math.sin(time * 3.1 + x * 0.04) * 2.2;
  const popScale = 1 + birthAnim * 0.18;
  ctx.translate(x, y + bob);
  ctx.scale(popScale, popScale);

  // Soft ground shadow
  ctx.fillStyle = "rgba(6, 20, 12, 0.34)";
  ctx.beginPath();
  ctx.ellipse(0, 24, 24, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  if (species === "sunflower") {
    drawLeaf(ctx, -11, 20, 12, 5, -0.35, "#368a3d", "#1d5b24");
    drawLeaf(ctx, 11, 20, 12, 5, 0.35, "#368a3d", "#1d5b24");
    ctx.strokeStyle = "#3f9c46";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 20);
    ctx.quadraticCurveTo(3, 4, 0, -8);
    ctx.stroke();
    drawSunflowerHead(ctx, 0, -10, 1, time);
  } else if (species === "twinsunflower") {
    drawLeaf(ctx, -12, 20, 13, 5, -0.35, "#368a3d", "#1d5b24");
    drawLeaf(ctx, 12, 20, 13, 5, 0.35, "#368a3d", "#1d5b24");
    ctx.strokeStyle = "#3f9c46";
    ctx.lineWidth = 4.8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 20);
    ctx.quadraticCurveTo(-12, 4, -12, -10);
    ctx.moveTo(0, 20);
    ctx.quadraticCurveTo(12, 4, 12, -12);
    ctx.stroke();
    drawSunflowerHead(ctx, -12, -12, 0.72, time);
    drawSunflowerHead(ctx, 12, -14, 0.74, time + 0.9);
  } else if (
    species === "peashooter" ||
    species === "snowpea" ||
    species === "firepea" ||
    species === "repeater"
  ) {
    const isSnow = species === "snowpea";
    const isFire = species === "firepea";
    const isRep = species === "repeater";
    const mainCol = isSnow ? "#4fd1f2" : isFire ? "#fb923c" : isRep ? "#31a34b" : "#56c758";
    const darkCol = isSnow ? "#0e7490" : isFire ? "#9a3412" : isRep ? "#14532d" : "#247b2c";

    drawLeaf(ctx, -12, 20, 13, 5, -0.3, "#3c9a42", "#1e5e24");
    drawLeaf(ctx, 12, 20, 13, 5, 0.3, "#3c9a42", "#1e5e24");

    ctx.strokeStyle = isFire ? "#65a30d" : "#3b9d44";
    ctx.lineWidth = 6.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 20);
    ctx.quadraticCurveTo(-4, 4, 0, -10);
    ctx.stroke();

    if (isRep) {
      drawLeaf(ctx, -14, -14, 7, 3.5, -2.5, "#166534");
      drawLeaf(ctx, -13, -8, 6.5, 3, -2.9, "#22c55e");
    }
    if (isSnow) {
      for (let i = 0; i < 4; i += 1) {
        drawLeaf(ctx, -12 - i * 1.5, -16 + i * 4, 6, 2.4, -2.6 + i * 0.2, "#bae6fd");
      }
    }
    if (isFire) {
      // Flame crest behind head
      for (let i = 0; i < 4; i += 1) {
        drawLeaf(ctx, -12 - i * 1.8, -18 + i * 4.5, 7, 2.8, -2.7 + i * 0.22, i % 2 === 0 ? "#fde047" : "#ef4444");
      }
    }

    const kick = -recoil * 4.5;
    ctx.save();
    ctx.translate(kick, 0);
    ctx.fillStyle = mainCol;
    ctx.strokeStyle = darkCol;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(4, -20, 20, 15, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = darkCol;
    ctx.beginPath();
    ctx.ellipse(24, -12.5, 3.5, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = mainCol;
    ctx.beginPath();
    ctx.arc(-1, -13, 14.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#082012";
    ctx.beginPath();
    ctx.arc(4, -16, 2.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isFire ? "#fef08a" : "#ffffff";
    ctx.beginPath();
    ctx.arc(4.8, -16.8, 1, 0, Math.PI * 2);
    ctx.fill();

    if (isRep || isFire) {
      ctx.strokeStyle = "#082012";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, -21);
      ctx.lineTo(8, -18.5);
      ctx.stroke();
    }
    ctx.restore();
  } else if (species === "melonpult") {
    drawLeaf(ctx, -14, 18, 15, 6, -0.25, "#15803d", "#052e16");
    drawLeaf(ctx, 14, 18, 15, 6, 0.25, "#15803d", "#052e16");

    // Melon body base
    ctx.fillStyle = "#22c55e";
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, 6, 20, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Stripes
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-6, 6, 12, -1.1, 1.1);
    ctx.arc(6, 6, 12, Math.PI - 1.1, Math.PI + 1.1);
    ctx.stroke();

    // Catapult arm + melon ammo
    const fling = recoil * 0.45;
    ctx.save();
    ctx.rotate(-fling);
    ctx.strokeStyle = "#65a30d";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-10, -22);
    ctx.stroke();
    ctx.fillStyle = "#16a34a";
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(-10, -23, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Eyes
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(5, 2, 3.2, 0, Math.PI * 2);
    ctx.arc(13, 2, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#082012";
    ctx.beginPath();
    ctx.arc(6, 2, 1.6, 0, Math.PI * 2);
    ctx.arc(14, 2, 1.6, 0, Math.PI * 2);
    ctx.fill();
  } else if (species === "wallnut") {
    ctx.fillStyle = "#c0854a";
    ctx.strokeStyle = "#6c431b";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, 2, 18, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "rgba(255, 225, 185, 0.22)";
    ctx.beginPath();
    ctx.ellipse(-6, -5, 6, 11, -0.2, 0, Math.PI * 2);
    ctx.fill();

    if (hpRatio < 0.68) {
      ctx.strokeStyle = "#4d2d10";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-8, -12);
      ctx.lineTo(-2, -4);
      ctx.lineTo(-7, 4);
      ctx.stroke();
    }
    if (hpRatio < 0.35) {
      ctx.beginPath();
      ctx.moveTo(8, -10);
      ctx.lineTo(3, 1);
      ctx.lineTo(10, 10);
      ctx.stroke();
    }

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-5, -4, 4, 0, Math.PI * 2);
    ctx.arc(6, -4, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1c130a";
    ctx.beginPath();
    ctx.arc(-4.5, -3.8, 1.9, 0, Math.PI * 2);
    ctx.arc(6.5, -3.8, 1.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#4d2d10";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-4, 6);
    ctx.quadraticCurveTo(1, 8, 6, 5);
    ctx.stroke();
  } else if (species === "potatomine") {
    ctx.fillStyle = "#6b4827";
    ctx.beginPath();
    ctx.ellipse(0, 16, 20, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    if (armed) {
      ctx.fillStyle = "#d9a96d";
      ctx.strokeStyle = "#784f22";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 5, 16, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#1f1407";
      ctx.beginPath();
      ctx.arc(-4.5, 3, 2.2, 0, Math.PI * 2);
      ctx.arc(4.5, 3, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "#855829";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, armed ? -7 : 8);
    ctx.lineTo(0, armed ? -19 : -6);
    ctx.stroke();

    const blink = armed ? Math.sin(time * 9) > 0 : Math.sin(time * 2.5) > 0.6;
    ctx.fillStyle = armed ? (blink ? "#ef4444" : "#991b1b") : "#f59e0b";
    ctx.beginPath();
    ctx.arc(0, armed ? -21 : -8, armed ? 4 : 2.6, 0, Math.PI * 2);
    ctx.fill();
  } else if (species === "cherrybomb") {
    const swell = 1 + (0.85 - Math.max(0, fuseTimer)) * 0.25;
    ctx.scale(swell, swell);

    ctx.strokeStyle = "#3f9c46";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-11, 2);
    ctx.quadraticCurveTo(-4, -18, 2, -22);
    ctx.quadraticCurveTo(10, -14, 12, 4);
    ctx.stroke();

    [-11, 11].forEach((cx, idx) => {
      ctx.fillStyle = "#dc2626";
      ctx.strokeStyle = "#7f1d1d";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, idx === 0 ? 6 : 8, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#111827";
      ctx.beginPath();
      ctx.arc(cx - 3, idx === 0 ? 4 : 6, 2, 0, Math.PI * 2);
      ctx.arc(cx + 3, idx === 0 ? 4 : 6, 2, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#fde047";
    ctx.beginPath();
    ctx.arc(2, -23, 3.5 + Math.sin(time * 24) * 1.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (species === "jalapeno") {
    const swell = 1 + (0.65 - Math.max(0, fuseTimer)) * 0.35;
    ctx.scale(swell, swell);

    // Stem
    ctx.strokeStyle = "#22c55e";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.quadraticCurveTo(6, -24, 10, -21);
    ctx.stroke();

    // Chili pod
    ctx.fillStyle = "#ef4444";
    ctx.strokeStyle = "#7f1d1d";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-10, -14);
    ctx.quadraticCurveTo(0, -20, 10, -12);
    ctx.quadraticCurveTo(14, 8, 2, 22);
    ctx.quadraticCurveTo(-11, 10, -10, -14);
    ctx.fill();
    ctx.stroke();

    // Angry glowing eyes
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.arc(-4, -3, 2.5, 0, Math.PI * 2);
    ctx.arc(4, -3, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  if (hurtFlash > 0.05) {
    ctx.fillStyle = `rgba(255, 255, 255, ${hurtFlash * 0.45})`;
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawZombieSprite(ctx: CanvasRenderingContext2D, z: ZombieEntity, y: number) {
  ctx.save();
  const isBoss = z.kind === "boss";
  const scale = isBoss ? 1.55 : z.kind === "sprinter" ? 0.96 : 1;
  const sway = z.isEating ? Math.sin(z.walkPhase * 1.8) * 3 : Math.sin(z.walkPhase) * 2.5;
  ctx.translate(z.x, y - (isBoss ? 14 : 0));
  ctx.scale(scale, scale);

  // Ground shadow
  ctx.fillStyle = isBoss ? "rgba(6, 16, 12, 0.48)" : "rgba(6, 16, 12, 0.36)";
  ctx.beginPath();
  ctx.ellipse(0, 28, isBoss ? 24 : 17, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  const chilled = z.chillTimer > 0;
  const skinColor = chilled ? "#86c5da" : isBoss ? "#78925a" : "#9dbb78";
  const coatColor = chilled
    ? "#3b5e76"
    : isBoss
      ? "#3b1d3e"
      : z.kind === "sprinter"
        ? "#0f766e"
        : "#4b3b34";
  const pantsColor = chilled ? "#263f54" : "#2f3848";

  // Legs
  const stride = z.isEating ? 0 : Math.sin(z.walkPhase) * 6;
  ctx.strokeStyle = pantsColor;
  ctx.lineWidth = isBoss ? 8 : 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-4, 6);
  ctx.lineTo(-5 - stride, 25);
  ctx.moveTo(4, 6);
  ctx.lineTo(5 + stride, 25);
  ctx.stroke();

  // Torso
  ctx.fillStyle = coatColor;
  ctx.beginPath();
  ctx.roundRect(isBoss ? -14 : -10, -14 + sway * 0.3, isBoss ? 28 : 20, 24, 5);
  ctx.fill();

  // Boss shoulder armor & tie
  if (isBoss) {
    ctx.fillStyle = "#b45309";
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(-13, -10 + sway * 0.3, 6.5, 0, Math.PI * 2);
    ctx.arc(13, -10 + sway * 0.3, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.fillStyle = z.kind === "sprinter" ? "#facc15" : "#b91c1c";
  ctx.beginPath();
  ctx.moveTo(-2, -10 + sway * 0.3);
  ctx.lineTo(-4, 4 + sway * 0.3);
  ctx.lineTo(0, 4 + sway * 0.3);
  ctx.closePath();
  ctx.fill();

  // Reaching arms
  ctx.strokeStyle = coatColor;
  ctx.lineWidth = isBoss ? 6.5 : 5;
  ctx.beginPath();
  ctx.moveTo(-6, -8 + sway * 0.3);
  ctx.lineTo(-22, -5 + Math.cos(z.walkPhase) * 2);
  ctx.stroke();

  // Flag bearer banner
  if (z.kind === "flag") {
    ctx.strokeStyle = "#854d0e";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-18, 6);
    ctx.lineTo(-18, -42);
    ctx.stroke();
    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.moveTo(-18, -42);
    ctx.lineTo(6, -35);
    ctx.lineTo(-18, -26);
    ctx.closePath();
    ctx.fill();
  }

  // Head
  ctx.fillStyle = skinColor;
  ctx.strokeStyle = "#3f4d2e";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, -23 + sway * 0.3, 12.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Eyes (Boss glows red!)
  ctx.fillStyle = isBoss ? "#ef4444" : "#fef9c3";
  ctx.beginPath();
  ctx.arc(-5, -24 + sway * 0.3, 3.2, 0, Math.PI * 2);
  ctx.arc(2.5, -24 + sway * 0.3, 2.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#111827";
  ctx.beginPath();
  ctx.arc(-5.5, -24 + sway * 0.3, 1.3, 0, Math.PI * 2);
  ctx.arc(2, -24 + sway * 0.3, 1.2, 0, Math.PI * 2);
  ctx.fill();

  // Sprinter headband
  if (z.kind === "sprinter") {
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(-12.5, -31 + sway * 0.3, 25, 4);
  }

  // Screen-door Shield
  if (z.kind === "screendoor" && z.armorHp > 0) {
    ctx.fillStyle = "rgba(148, 163, 184, 0.85)";
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-24, -22 + sway * 0.3, 10, 42, 3);
    ctx.fill();
    ctx.stroke();
  }

  // Armor headgear
  if (z.kind === "conehead" && z.armorHp > 0) {
    ctx.fillStyle = "#f97316";
    ctx.strokeStyle = "#9a3412";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-12, -30 + sway * 0.3);
    ctx.lineTo(0, -52 + sway * 0.3);
    ctx.lineTo(12, -30 + sway * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (z.kind === "buckethead" && z.armorHp > 0) {
    ctx.fillStyle = "#94a3b8";
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-12, -29 + sway * 0.3);
    ctx.lineTo(-9, -46 + sway * 0.3);
    ctx.lineTo(9, -46 + sway * 0.3);
    ctx.lineTo(12, -29 + sway * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.fillRect(-5, -44 + sway * 0.3, 3.5, 13);
  } else if (isBoss) {
    // Crown / Horned Boss Helm
    ctx.fillStyle = z.armorHp > 0 ? "#b45309" : "#4c1d95";
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-13, -31 + sway * 0.3);
    ctx.lineTo(-10, -45 + sway * 0.3);
    ctx.lineTo(-3, -37 + sway * 0.3);
    ctx.lineTo(0, -49 + sway * 0.3);
    ctx.lineTo(4, -37 + sway * 0.3);
    ctx.lineTo(10, -45 + sway * 0.3);
    ctx.lineTo(13, -31 + sway * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  if (z.hurtFlash > 0.08) {
    ctx.fillStyle = `rgba(255, 255, 255, ${z.hurtFlash * 0.42})`;
    ctx.beginPath();
    ctx.arc(0, -10, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  const totalMax = z.maxHp + z.maxArmorHp;
  const totalCur = Math.max(0, z.hp) + Math.max(0, z.armorHp);
  if (totalCur < totalMax && !isBoss) {
    const bw = 28;
    const ratio = totalCur / totalMax;
    ctx.fillStyle = "rgba(0,0,0,0.55)";
    ctx.fillRect(-bw / 2, -58, bw, 4);
    ctx.fillStyle = chilled ? "#38bdf8" : ratio > 0.4 ? "#84cc16" : "#ef4444";
    ctx.fillRect(-bw / 2, -58, bw * ratio, 4);
  }

  ctx.restore();
}

export function renderPvzFrame(
  ctx: CanvasRenderingContext2D,
  state: PvzGameState,
  hoverCell: { row: number; col: number } | null,
  timeSec: number,
) {
  const level = getLevelDef(state.levelId);
  const isDusk = level.atmosphere === "dusk";

  ctx.save();

  if (state.screenShake > 0.01) {
    const mag = state.screenShake * 6;
    ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
  }

  const skyGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
  if (isDusk) {
    skyGrad.addColorStop(0, "#1d1a38");
    skyGrad.addColorStop(0.25, "#3f2e4e");
    skyGrad.addColorStop(1, "#122417");
  } else {
    skyGrad.addColorStop(0, "#1b4332");
    skyGrad.addColorStop(0.22, "#2d6a4f");
    skyGrad.addColorStop(1, "#0b2416");
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  ctx.fillStyle = isDusk ? "#2c2420" : "#443427";
  ctx.fillRect(0, LAWN_TOP - 8, LAWN_LEFT, GRID_ROWS * CELL_H + 16);
  ctx.fillStyle = isDusk ? "#3d312a" : "#5e4937";
  ctx.fillRect(LAWN_LEFT - 18, LAWN_TOP - 8, 18, GRID_ROWS * CELL_H + 16);

  ctx.fillStyle = isDusk ? "#2a2b34" : "#554e42";
  ctx.fillRect(LAWN_RIGHT, LAWN_TOP - 8, CANVAS_WIDTH - LAWN_RIGHT, GRID_ROWS * CELL_H + 16);

  for (let r = 0; r < GRID_ROWS; r += 1) {
    for (let c = 0; c < GRID_COLS; c += 1) {
      const tx = LAWN_LEFT + c * CELL_W;
      const ty = LAWN_TOP + r * CELL_H;
      const alt = (r + c) % 2 === 0;
      if (isDusk) {
        ctx.fillStyle = alt ? "#2a5d3b" : "#224e31";
      } else {
        ctx.fillStyle = alt ? "#489844" : "#3a8437";
      }
      ctx.fillRect(tx, ty, CELL_W, CELL_H);
    }
  }

  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  ctx.strokeRect(LAWN_LEFT, LAWN_TOP, GRID_COLS * CELL_W, GRID_ROWS * CELL_H);

  if (hoverCell && state.selectedCard) {
    const hx = LAWN_LEFT + hoverCell.col * CELL_W;
    const hy = LAWN_TOP + hoverCell.row * CELL_H;
    const occupied = state.plants.some((p) => p.row === hoverCell.row && p.col === hoverCell.col);

    if (state.selectedCard === "shovel") {
      ctx.fillStyle = occupied ? "rgba(239, 68, 68, 0.25)" : "rgba(255,255,255,0.08)";
      ctx.fillRect(hx + 2, hy + 2, CELL_W - 4, CELL_H - 4);
    } else {
      const cardDef = PLANT_CARDS.find((c) => c.id === state.selectedCard);
      const ready =
        !occupied &&
        Boolean(cardDef) &&
        state.sun >= (cardDef?.cost ?? 9999) &&
        state.cooldowns[state.selectedCard] <= 0.01;
      ctx.fillStyle = occupied
        ? "rgba(248, 113, 113, 0.24)"
        : ready
          ? "rgba(187, 247, 208, 0.22)"
          : "rgba(251, 191, 36, 0.16)";
      ctx.fillRect(hx + 2, hy + 2, CELL_W - 4, CELL_H - 4);
      if (!occupied) {
        const { x, y } = cellCenter(hoverCell.row, hoverCell.col);
        drawPlantSprite(ctx, state.selectedCard, x, y, timeSec, { alpha: ready ? 0.58 : 0.26 });
      }
    }
  }

  // Lawnmowers
  for (const m of state.lawnmowers) {
    if (m.state === "spent") continue;
    const { y } = cellCenter(m.row, 0);
    ctx.save();
    ctx.translate(m.x, y + 10);
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath();
    ctx.ellipse(0, 12, 18, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.lineTo(-18, -16);
    ctx.stroke();

    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.roundRect(-14, -7, 28, 16, 5);
    ctx.fill();
    ctx.fillStyle = "#111827";
    ctx.beginPath();
    ctx.arc(-9, 10, 5.5, 0, Math.PI * 2);
    ctx.arc(9, 10, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Draw row-sorted entities
  for (let r = 0; r < GRID_ROWS; r += 1) {
    const rowPlants = state.plants.filter((p) => p.row === r);
    for (const p of rowPlants) {
      const { x, y } = cellCenter(p.row, p.col);
      drawPlantSprite(ctx, p.species, x, y, timeSec, {
        hpRatio: p.hp / p.maxHp,
        recoil: p.recoil,
        hurtFlash: p.hurtFlash,
        armed: p.armed,
        fuseTimer: p.fuseTimer,
        birthAnim: p.birthAnim,
      });
    }

    const rowZombies = state.zombies.filter((z) => z.row === r).sort((a, b) => a.x - b.x);
    const { y } = cellCenter(r, 0);
    for (const z of rowZombies) {
      drawZombieSprite(ctx, z, y);
    }
  }

  // Projectiles
  for (const pr of state.projectiles) {
    ctx.save();
    ctx.translate(pr.x, pr.y);
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.beginPath();
    ctx.ellipse(0, 26, 7, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    if (pr.kind === "fire") {
      const fireGlow = ctx.createRadialGradient(0, 0, 2, 0, 0, 15);
      fireGlow.addColorStop(0, "rgba(254, 240, 138, 0.95)");
      fireGlow.addColorStop(0.55, "rgba(249, 115, 22, 0.65)");
      fireGlow.addColorStop(1, "rgba(239, 68, 68, 0)");
      ctx.fillStyle = fireGlow;
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fb923c";
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, 8.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (pr.kind === "melon") {
      ctx.fillStyle = "#16a34a";
      ctx.strokeStyle = "#052e16";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#4ade80";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(-2, 0, 7, -1, 1);
      ctx.stroke();
    } else {
      ctx.fillStyle = pr.frozen ? "#38bdf8" : "#6ee755";
      ctx.strokeStyle = pr.frozen ? "#e0f2fe" : "#166534";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.beginPath();
      ctx.arc(-2.5, -2.5, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Particles
  for (const pt of state.particles) {
    const alpha = Math.max(0, 1 - pt.life / pt.maxLife);
    ctx.fillStyle = pt.color;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Sun orbs
  for (const s of state.suns) {
    ctx.save();
    ctx.translate(s.x, s.y);
    const fade = s.age > s.maxAge - 2 ? Math.max(0.25, (s.maxAge - s.age) / 2) : 1;
    ctx.globalAlpha = fade;

    const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, 26);
    glow.addColorStop(0, "rgba(254, 240, 138, 0.9)");
    glow.addColorStop(0.55, "rgba(250, 204, 21, 0.35)");
    glow.addColorStop(1, "rgba(250, 204, 21, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.rotate(timeSec * 1.1);
    ctx.fillStyle = "#fde047";
    for (let i = 0; i < 8; i += 1) {
      ctx.rotate(Math.PI / 4);
      ctx.beginPath();
      ctx.moveTo(-4, -13);
      ctx.lineTo(0, -21);
      ctx.lineTo(4, -13);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = "#facc15";
    ctx.strokeStyle = "#fef9c3";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Floating Texts
  ctx.textAlign = "center";
  ctx.font = "700 16px system-ui, sans-serif";
  for (const ft of state.floatingTexts) {
    const alpha = Math.max(0, 1 - ft.life / ft.maxLife);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "rgba(0,0,0,0.65)";
    ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
  }
  ctx.globalAlpha = 1;

  // Active Boss Health Bar at top center
  const activeBoss = state.zombies.find((z) => z.kind === "boss" && z.hp > 0);
  if (activeBoss) {
    const bossTotalMax = activeBoss.maxHp + activeBoss.maxArmorHp;
    const bossTotalCur = Math.max(0, activeBoss.hp) + Math.max(0, activeBoss.armorHp);
    const ratio = Math.max(0, Math.min(1, bossTotalCur / Math.max(1, bossTotalMax)));
    ctx.save();
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.strokeStyle = "rgba(250, 204, 21, 0.7)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(CANVAS_WIDTH / 2 - 190, 14, 380, 36, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#fde047";
    ctx.font = "700 11px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("DR. ZOMBOTANY OVERLORD", CANVAS_WIDTH / 2, 28);

    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.beginPath();
    ctx.roundRect(CANVAS_WIDTH / 2 - 165, 34, 330, 8, 4);
    ctx.fill();
    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.roundRect(CANVAS_WIDTH / 2 - 165, 34, 330 * ratio, 8, 4);
    ctx.fill();
    ctx.restore();
  }

  // Boss Approaching or Huge Wave Alert Banner
  if (state.bossBannerTimer > 0) {
    const alpha = Math.min(1, state.bossBannerTimer * 1.5);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "rgba(30, 10, 20, 0.86)";
    ctx.strokeStyle = "rgba(251, 191, 36, 0.85)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(CANVAS_WIDTH / 2 - 270, LAWN_TOP + 12, 540, 46, 23);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#fde047";
    ctx.font = "700 18px 'Playfair Display', Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("BOSS APPROACHING: DR. ZOMBOTANY OVERLORD!", CANVAS_WIDTH / 2, LAWN_TOP + 41);
    ctx.restore();
  } else if (state.hugeWaveBannerTimer > 0) {
    const alpha = Math.min(1, state.hugeWaveBannerTimer * 1.5);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
    ctx.strokeStyle = "rgba(248, 113, 113, 0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(CANVAS_WIDTH / 2 - 260, LAWN_TOP + 12, 520, 44, 22);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#fca5a5";
    ctx.font = "700 17px 'Playfair Display', Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("A HUGE WAVE OF ZOMBIES IS APPROACHING!", CANVAS_WIDTH / 2, LAWN_TOP + 40);
    ctx.restore();
  }

  // Top-left canvas HUD badge
  ctx.fillStyle = "rgba(6, 20, 16, 0.76)";
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(16, 16, 152, 44, 14);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#facc15";
  ctx.beginPath();
  ctx.arc(40, 38, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fef9c3";
  ctx.textAlign = "left";
  ctx.font = "700 18px system-ui, sans-serif";
  ctx.fillText(String(state.sun), 60, 44);

  ctx.fillStyle = "rgba(234, 244, 234, 0.85)";
  ctx.textAlign = "right";
  ctx.font = "600 12px system-ui, sans-serif";
  ctx.fillText(
    `Stage ${level.id}: ${level.name} · Wave ${Math.min(state.waveIndex, state.totalWaves)}${level.endless ? "" : `/${state.totalWaves}`}`,
    CANVAS_WIDTH - 20,
    38,
  );

  ctx.restore();
}

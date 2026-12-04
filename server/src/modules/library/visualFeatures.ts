import sharp from "sharp";

export type HueBucket =
  | "red"
  | "pink"
  | "orange"
  | "yellow"
  | "green"
  | "blue"
  | "purple"
  | "white"
  | "brown";

export const HUE_BUCKETS: HueBucket[] = [
  "red",
  "pink",
  "orange",
  "yellow",
  "green",
  "blue",
  "purple",
  "white",
  "brown",
];

export const HUE_LABELS: Record<HueBucket, string> = {
  red: "Crimson & Scarlet",
  pink: "Rose & Magenta",
  orange: "Apricot & Terracotta",
  yellow: "Golden & Amber",
  green: "Emerald Foliage",
  blue: "Sky & Cobalt Blue",
  purple: "Violet & Lavender",
  white: "Ivory & Alabaster",
  brown: "Woodland Bark & Earth",
};

export interface ImageFeatureVector {
  hueWeights: Record<HueBucket, number>;
  centerHues: Record<HueBucket, number>;
  outerHues: Record<HueBucket, number>;
  /** 4x4 spatial RGB layout (48 floats in [0..1]) */
  gridRgb: number[];
  /** [horizontal, vertical, diag45, diag135] normalized gradient shares */
  edgeOrientations: [number, number, number, number];
  foliageRatio: number;
  floralAccentRatio: number;
  barkRatio: number;
  waterRatio: number;
  brightnessAvg: number;
  saturationAvg: number;
  edgeContrast: number;
  paletteHex: string[];
  dominantHue: HueBucket;
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
  );
}

export function rgbToHsv(r: number, g: number, b: number): { h: number; s: number; v: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  const v = max;
  const s = max === 0 ? 0 : d / max;
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
    else if (max === gn) h = ((bn - rn) / d + 2) * 60;
    else h = ((rn - gn) / d + 4) * 60;
  }
  return { h, s, v };
}

export function classifyPixelHue(h: number, s: number, v: number): HueBucket | null {
  if (v < 0.12) return null; // deep shadow
  if (s < 0.16 && v >= 0.72) return "white";
  // Woody bark / dry soil / seedhead brown
  if (h >= 12 && h < 48 && v >= 0.16 && v < 0.56 && s >= 0.16 && s < 0.72) {
    return "brown";
  }
  if (s < 0.14) return null; // neutral gray stone/concrete
  if ((h >= 340 || h < 14) && v > 0.3) return s < 0.52 && v > 0.64 ? "pink" : "red";
  if (h >= 14 && h < 40) return "orange";
  if (h >= 40 && h < 74) return "yellow";
  if (h >= 74 && h < 168) return "green";
  if (h >= 168 && h < 252) return "blue";
  if (h >= 252 && h < 312) return "purple";
  if (h >= 312 && h < 340) return "pink";
  return null;
}

function emptyHueMap(): Record<HueBucket, number> {
  return {
    red: 0,
    pink: 0,
    orange: 0,
    yellow: 0,
    green: 0,
    blue: 0,
    purple: 0,
    white: 0,
    brown: 0,
  };
}

export async function extractImageFeatureVector(imageBuffer: Buffer): Promise<ImageFeatureVector> {
  const size = 64;
  const { data } = await sharp(imageBuffer, { failOn: "none", limitInputPixels: 25_000_000 })
    .rotate()
    .resize(size, size, { fit: "cover" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const hueCounts = emptyHueMap();
  const centerCounts = emptyHueMap();
  const outerCounts = emptyHueMap();
  const bucketRgbSum: Record<HueBucket, [number, number, number, number]> = {
    red: [0, 0, 0, 0],
    pink: [0, 0, 0, 0],
    orange: [0, 0, 0, 0],
    yellow: [0, 0, 0, 0],
    green: [0, 0, 0, 0],
    blue: [0, 0, 0, 0],
    purple: [0, 0, 0, 0],
    white: [0, 0, 0, 0],
    brown: [0, 0, 0, 0],
  };

  // 4x4 grid sums (16 cells x 3 channels)
  const gridSums = new Float64Array(16 * 3);
  const gridCounts = new Float64Array(16);

  let satSum = 0;
  let valSum = 0;
  let edgeAccum = 0;
  let gradH = 0;
  let gradV = 0;
  let gradD1 = 0;
  let gradD2 = 0;
  const totalPixels = size * size;
  let centerFloralPixels = 0;
  let totalCenterPixels = 0;

  const lumaAt = (px: number, py: number) => {
    const i = (py * size + px) * 3;
    return (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
  };

  for (let y = 0; y < size; y += 1) {
    const gy = Math.min(3, Math.floor(y / 16));
    for (let x = 0; x < size; x += 1) {
      const gx = Math.min(3, Math.floor(x / 16));
      const gIdx = gy * 4 + gx;

      const idx = (y * size + x) * 3;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      gridSums[gIdx * 3] += r / 255;
      gridSums[gIdx * 3 + 1] += g / 255;
      gridSums[gIdx * 3 + 2] += b / 255;
      gridCounts[gIdx] += 1;

      const { h, s, v } = rgbToHsv(r, g, b);
      satSum += s;
      valSum += v;

      if (x > 0 && y > 0) {
        const l00 = lumaAt(x, y);
        const lLeft = lumaAt(x - 1, y);
        const lUp = lumaAt(x, y - 1);
        const lDiag1 = lumaAt(x - 1, y - 1);
        const lDiag2 = x + 1 < size ? lumaAt(x + 1, y - 1) : lUp;
        const dh = Math.abs(l00 - lLeft);
        const dv = Math.abs(l00 - lUp);
        const dd1 = Math.abs(l00 - lDiag1);
        const dd2 = Math.abs(l00 - lDiag2);
        gradH += dh;
        gradV += dv;
        gradD1 += dd1;
        gradD2 += dd2;
        edgeAccum += (dh + dv) * 0.5;
      }

      const bucket = classifyPixelHue(h, s, v);
      const isCenter = x >= 14 && x <= 50 && y >= 14 && y <= 50;
      const weight = isCenter ? 1.55 : 1.0;

      if (bucket) {
        hueCounts[bucket] += weight;
        if (isCenter) centerCounts[bucket] += 1;
        else outerCounts[bucket] += 1;

        bucketRgbSum[bucket][0] += r;
        bucketRgbSum[bucket][1] += g;
        bucketRgbSum[bucket][2] += b;
        bucketRgbSum[bucket][3] += 1;
        if (isCenter) {
          totalCenterPixels += 1;
          if (bucket !== "green" && bucket !== "brown") centerFloralPixels += 1;
        }
      } else if (isCenter) {
        totalCenterPixels += 1;
      }
    }
  }

  const normalizeMap = (counts: Record<HueBucket, number>) => {
    const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
    const out = emptyHueMap();
    for (const k of HUE_BUCKETS) out[k] = Number((counts[k] / total).toFixed(4));
    return out;
  };

  const hueWeights = normalizeMap(hueCounts);
  const centerHues = normalizeMap(centerCounts);
  const outerHues = normalizeMap(outerCounts);

  const sortedBuckets = [...HUE_BUCKETS].sort((a, b) => hueWeights[b] - hueWeights[a]);
  const topFloral = sortedBuckets.find((b) => b !== "green" && b !== "brown" && hueWeights[b] >= 0.11);
  const dominantHue =
    topFloral && (hueWeights[topFloral] >= 0.16 || centerHues[topFloral] >= 0.22)
      ? topFloral
      : sortedBuckets[0];

  const paletteHex: string[] = [];
  for (const b of sortedBuckets) {
    const [, , , cnt] = bucketRgbSum[b];
    if (cnt > 8 && paletteHex.length < 4) {
      const [sr, sg, sb] = bucketRgbSum[b];
      paletteHex.push(rgbToHex(sr / cnt, sg / cnt, sb / cnt));
    }
  }
  if (paletteHex.length === 0) paletteHex.push("#2d6a4f", "#74c69d");

  const gridRgb: number[] = [];
  for (let i = 0; i < 16; i += 1) {
    const c = gridCounts[i] || 1;
    gridRgb.push(
      Number((gridSums[i * 3] / c).toFixed(3)),
      Number((gridSums[i * 3 + 1] / c).toFixed(3)),
      Number((gridSums[i * 3 + 2] / c).toFixed(3)),
    );
  }

  const gradTotal = gradH + gradV + gradD1 + gradD2 || 1;
  const edgeOrientations: [number, number, number, number] = [
    Number((gradH / gradTotal).toFixed(3)),
    Number((gradV / gradTotal).toFixed(3)),
    Number((gradD1 / gradTotal).toFixed(3)),
    Number((gradD2 / gradTotal).toFixed(3)),
  ];

  const foliageRatio = hueWeights.green;
  const barkRatio = hueWeights.brown;
  const waterRatio = outerHues.blue;
  const floralAccentRatio =
    totalCenterPixels > 0 ? centerFloralPixels / totalCenterPixels : Math.max(0, 1 - foliageRatio);

  return {
    hueWeights,
    centerHues,
    outerHues,
    gridRgb,
    edgeOrientations,
    foliageRatio: Number(foliageRatio.toFixed(4)),
    floralAccentRatio: Number(floralAccentRatio.toFixed(4)),
    barkRatio: Number(barkRatio.toFixed(4)),
    waterRatio: Number(waterRatio.toFixed(4)),
    brightnessAvg: Number((valSum / totalPixels).toFixed(4)),
    saturationAvg: Number((satSum / totalPixels).toFixed(4)),
    edgeContrast: Number((edgeAccum / totalPixels).toFixed(4)),
    paletteHex,
    dominantHue,
  };
}

export function cosineSimilarity(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (let i = 0; i < len; i += 1) {
    dot += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }
  if (magA === 0 || magB === 0) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

export function histogramIntersection(a: Record<HueBucket, number>, b: Record<HueBucket, number>): number {
  let sum = 0;
  for (const k of HUE_BUCKETS) {
    sum += Math.min(a[k] ?? 0, b[k] ?? 0);
  }
  return Math.max(0, Math.min(1, sum));
}

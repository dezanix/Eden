import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import {
  AutoProcessor,
  AutoTokenizer,
  CLIPTextModelWithProjection,
  CLIPVisionModelWithProjection,
  RawImage,
  env,
  type PreTrainedModel,
  type PreTrainedTokenizer,
  type Processor,
} from "@huggingface/transformers";

export const CLIP_MODEL_ID = "Xenova/clip-vit-base-patch32";
export const CLIP_EMBEDDING_DIM = 512;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "../../../..");
env.cacheDir = path.join(PROJECT_ROOT, ".cache", "huggingface");

export interface ClipSpeciesIndexEntry {
  speciesId: string;
  commonName: string;
  scientificName: string;
  textEmbed: number[];
  imageEmbeds: {
    url: string;
    thumbUrl: string;
    vec: number[];
  }[];
}

export interface ClipCatalogIndex {
  modelId: string;
  dimension: number;
  generatedAt: string;
  botanicalGatePrompts: {
    positive: number[][];
    negative: number[][];
  };
  morphologyPrompts: {
    label: string;
    vec: number[];
  }[];
  species: Record<string, ClipSpeciesIndexEntry>;
}

export const BOTANICAL_POSITIVE_PROMPTS = [
  "a close-up photograph of a real flower, plant petals, or botanical blossom",
  "a photograph of green leaves, foliage, tree branches, fern fronds, or succulent plant",
  "nature photography of a garden flower, wildflower, cactus, moss, or aquatic water plant",
];

export const BOTANICAL_NEGATIVE_PROMPTS = [
  "a photograph of a car, vehicle, building, architecture, street, or interior room",
  "a photograph of an electronic device, phone, computer, furniture, shoe, or everyday plastic object",
  "a photograph of a person, human face, pet animal, cooked meal, or flat graphic logo",
];

export const MORPHOLOGY_LABELS = [
  "layered spiral rose or peony garden flower petals",
  "trumpet, bell, or star-shaped lily petals with stamens",
  "radial daisy or sunflower blossom with central disc",
  "bilateral tropical orchid petals with patterned lip",
  "cupped tulip or poppy flower blossom",
  "broad glossy tropical foliage leaves such as monstera or philodendron",
  "thick fleshy succulent agave leaves or spiny ribbed cactus stem",
  "feathery pinnate fern fronds or arching palm leaves",
  "woody tree trunk bark, twigs, and forest canopy foliage",
  "floating aquatic lotus or water lily pads and blossoms on water",
];

let cachedIndex: ClipCatalogIndex | null = null;

export function loadClipCatalogIndex(): ClipCatalogIndex | null {
  if (cachedIndex) return cachedIndex;
  try {
    const indexPath = path.resolve(__dirname, "curatedClipEmbeddings.json");
    cachedIndex = JSON.parse(readFileSync(indexPath, "utf8")) as ClipCatalogIndex;
    return cachedIndex;
  } catch {
    return null;
  }
}

export function clearLoadedClipIndexCache(): void {
  cachedIndex = null;
}

interface LoadedClipRuntime {
  processor: Processor;
  visionModel: PreTrainedModel;
  tokenizer: PreTrainedTokenizer;
  textModel: PreTrainedModel;
}

let runtimePromise: Promise<LoadedClipRuntime> | null = null;
let runtimeReady = false;

export function isClipModelWarm(): boolean {
  return runtimeReady;
}

export async function getClipRuntime(): Promise<LoadedClipRuntime> {
  if (!runtimePromise) {
    runtimePromise = (async () => {
      const [processor, visionModel, tokenizer, textModel] = await Promise.all([
        AutoProcessor.from_pretrained(CLIP_MODEL_ID),
        CLIPVisionModelWithProjection.from_pretrained(CLIP_MODEL_ID, { dtype: "q8" }),
        AutoTokenizer.from_pretrained(CLIP_MODEL_ID),
        CLIPTextModelWithProjection.from_pretrained(CLIP_MODEL_ID, { dtype: "q8" }),
      ]);
      runtimeReady = true;
      return { processor, visionModel, tokenizer, textModel };
    })().catch((err) => {
      runtimePromise = null;
      runtimeReady = false;
      throw err;
    });
  }
  return runtimePromise;
}

export function l2Normalize(vec: ArrayLike<number>): number[] {
  let sqSum = 0;
  for (let i = 0; i < vec.length; i += 1) {
    const v = Number(vec[i]) || 0;
    sqSum += v * v;
  }
  const norm = Math.sqrt(sqSum) || 1;
  const out = new Array<number>(vec.length);
  for (let i = 0; i < vec.length; i += 1) {
    out[i] = Math.round(((Number(vec[i]) || 0) / norm) * 1e5) / 1e5;
  }
  return out;
}

export function dotCosine(a: ArrayLike<number>, b: ArrayLike<number>): number {
  const len = Math.min(a.length, b.length);
  let sum = 0;
  for (let i = 0; i < len; i += 1) {
    sum += (a[i] ?? 0) * (b[i] ?? 0);
  }
  return sum;
}

/**
 * Decodes, auto-orients EXIF, normalizes to sRGB RGB24, and produces an L2-normalized
 * 512-d CLIP vision embedding for any uploaded or catalog plant photograph.
 */
export async function computeClipImageEmbedding(imageBuffer: Buffer): Promise<number[]> {
  const { processor, visionModel } = await getClipRuntime();
  const { data, info } = await sharp(imageBuffer)
    .rotate()
    .resize(320, 320, { fit: "inside", withoutEnlargement: false })
    .removeAlpha()
    .toColorspace("srgb")
    .raw()
    .toBuffer({ resolveWithObject: true });

  const rawImage = new RawImage(new Uint8ClampedArray(data), info.width, info.height, info.channels);
  const imageInputs = await processor(rawImage);
  const outputs = await visionModel(imageInputs);
  const embedTensor = outputs.image_embeds as { data: Float32Array };
  return l2Normalize(embedTensor.data);
}

export async function computeClipTextEmbeddings(texts: string[]): Promise<number[][]> {
  if (texts.length === 0) return [];
  const { tokenizer, textModel } = await getClipRuntime();
  const textInputs = tokenizer(texts, { padding: true, truncation: true });
  const outputs = await textModel(textInputs);
  const tensor = outputs.text_embeds as { data: Float32Array; dims: number[] };
  const dim = tensor.dims[1] || CLIP_EMBEDDING_DIM;
  const result: number[][] = [];
  for (let row = 0; row < texts.length; row += 1) {
    const slice = tensor.data.subarray(row * dim, (row + 1) * dim);
    result.push(l2Normalize(slice));
  }
  return result;
}

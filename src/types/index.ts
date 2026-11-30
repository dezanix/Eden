export type ToolType = "select" | "plant" | "move" | "erase" | "decorate";

export type ObjectType =
  | "flower"
  | "tree"
  | "bush"
  | "herb"
  | "rock"
  | "pond"
  | "path"
  | "lantern"
  | "fence"
  | "bench";

export interface PlacedObject {
  id: string;
  type: ObjectType;
  speciesId?: string;
  x: number; // garden coordinates, 0..100
  y: number; // garden coordinates, 0..100
  rotation: number; // degrees
  scale: number;
  layer: number;
}

export interface EnvConfig {
  id: string;
  name: string;
  skyTop: string;
  skyBottom: string;
  ground: string;
  sun: string;
  accent: string;
  fog: string;
}

export interface PlantState {
  id: string;
  progress: number; // 0..1
  hydrated: boolean;
  bloomed: boolean;
  plantedAt: number;
  updatedAt: number;
  durationMs: number;
}

export interface JournalEntry {
  id: string;
  date: string;
  note: string;
  milestone: string;
}

export interface SoundSettings {
  enabled: boolean;
  volume: number; // 0..1
  ambience: "forest" | "meadow" | "night" | "tropical";
}

export interface UserProfile {
  name: string;
  gardenName: string;
  joinedAt: number;
}

export interface Stats {
  planted: number;
  watered: number;
  bloomed: number;
  placed: number;
}

export interface Camera {
  x: number;
  y: number;
  scale: number;
}

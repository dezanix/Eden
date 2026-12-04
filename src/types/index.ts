export type GlobalWeatherMode = "clear" | "rain" | "sunshine" | "snow" | "mist";

export type AsmrTrackId =
  | "auto"
  | "gentle-rain"
  | "heavy-rain"
  | "rain-window"
  | "gentle-wind"
  | "forest"
  | "birds"
  | "flowing-water"
  | "winter-wind"
  | "summer-ambience";

export interface AudioSettings {
  enabled: boolean;
  masterVolume: number; // 0..1
  ambientVolume: number; // 0..1
  track: AsmrTrackId;
}

export interface ToastMessage {
  id: number;
  message: string;
  tone: "success" | "info" | "warn" | "error";
}

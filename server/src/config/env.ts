export interface AppEnv {
  NODE_ENV: string;
  IS_DEV: boolean;
  IS_TEST: boolean;
  PORT: number;
  ALLOWED_ORIGINS: string[];
}

export function getEnv(): AppEnv {
  const nodeEnv = process.env.NODE_ENV || "development";
  const rawOrigins = process.env.ALLOWED_ORIGINS || "";
  const allowedOrigins = rawOrigins
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

  return {
    NODE_ENV: nodeEnv,
    IS_DEV: nodeEnv !== "production",
    IS_TEST: nodeEnv === "test" || Boolean(process.env.VITEST),
    PORT: Number(process.env.PORT || 3000),
    ALLOWED_ORIGINS: allowedOrigins,
  };
}

import express from "express";
import { getEnv } from "./config/env.ts";
import { createRequireAuth, type TokenVerifier } from "./middleware/auth.ts";
import { apiRateLimiter } from "./middleware/rateLimit.ts";
import { securityMiddleware } from "./middleware/security.ts";
import { createGamesRouter } from "./modules/games/gamesRoutes.ts";
import { createLibraryMediaRouter, createLibraryRouter } from "./modules/library/libraryRoutes.ts";
import { errorHandler } from "./utils/errors.ts";

export interface CreateAppOptions {
  tokenVerifier?: TokenVerifier;
}

export function createApp(options: CreateAppOptions = {}) {
  const app = express();
  const env = getEnv();
  const requireAuth = createRequireAuth(options.tokenVerifier);

  app.disable("x-powered-by");
  app.use(securityMiddleware);
  app.use("/api", createLibraryMediaRouter());
  app.use(express.json({ limit: "512kb" }));
  app.use("/api", apiRateLimiter);

  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "eden-api",
      environment: env.NODE_ENV,
      timestamp: new Date().toISOString(),
    });
  });

  app.use("/api", createGamesRouter(requireAuth));
  app.use("/api", createLibraryRouter());

  app.use("/api", (_req, res) => {
    res.status(404).json({ error: { code: "NOT_FOUND", message: "API route not found" } });
  });

  app.use(errorHandler);
  return app;
}

import { createServer } from "node:http";
import path from "node:path";
import express from "express";
import { createApp } from "./server/src/app.ts";
import { getEnv } from "./server/src/config/env.ts";
import { logger } from "./server/src/utils/logger.ts";

async function startServer() {
  const env = getEnv();
  const app = createApp();
  const httpServer = createServer(app);

  const heroFramesDir = path.resolve(process.cwd(), "public", "hero section");
  app.use(
    "/hero%20section",
    express.static(heroFramesDir, {
      maxAge: "7d",
      immutable: true,
    }),
  );

  if (env.IS_DEV) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), "dist");
    app.use(
      "/assets",
      express.static(path.join(distDir, "assets"), {
        maxAge: "365d",
        immutable: true,
      }),
    );
    app.use(express.static(distDir, { index: false, maxAge: "1d" }));
    app.get("/{*path}", (_req, res) => {
      res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  httpServer.listen(env.PORT, "0.0.0.0", () => {
    logger.info("EDEN server listening", {
      port: env.PORT,
      mode: env.NODE_ENV,
    });
    // Defer heavy CLIP ViT-B/32 warmup so initial page load & reload respond immediately
    const warmupTimer = setTimeout(() => {
      import("./server/src/modules/library/clipVisualEngine.ts")
        .then(({ getClipRuntime }) => getClipRuntime())
        .then(() => logger.info("CLIP Vision-Language engine ready"))
        .catch((err) => {
          logger.warn("CLIP Vision warmup deferred", {
            error: err instanceof Error ? err.message : String(err),
          });
        });
    }, 5000);
    warmupTimer.unref();
  });
}

startServer().catch((err) => {
  logger.error("Failed to start EDEN server", {
    error: err instanceof Error ? err.message : String(err),
  });
  process.exit(1);
});

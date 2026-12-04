import type { NextFunction, Request, Response } from "express";
import { RateLimitError } from "../utils/errors.ts";

interface Bucket {
  timestamps: number[];
}

export function createRateLimiter(options: { windowMs: number; max: number; keyPrefix: string }) {
  const buckets = new Map<string, Bucket>();

  // Periodic cleanup of expired buckets to keep memory bounded
  const cleanupTimer = setInterval(() => {
    const cutoff = Date.now() - options.windowMs;
    for (const [k, b] of buckets.entries()) {
      b.timestamps = b.timestamps.filter((t) => t > cutoff);
      if (b.timestamps.length === 0) buckets.delete(k);
    }
  }, Math.max(options.windowMs, 30_000));
  cleanupTimer.unref?.();

  return (req: Request, res: Response, next: NextFunction) => {
    if (process.env.VITEST && req.headers["x-enable-rate-limit-test"] !== "true") {
      return next();
    }

    const now = Date.now();
    const cutoff = now - options.windowMs;
    const identity = req.authUser?.uid || req.ip || "anonymous";
    const key = `${options.keyPrefix}:${identity}`;
    const bucket = buckets.get(key) ?? { timestamps: [] };
    bucket.timestamps = bucket.timestamps.filter((t) => t > cutoff);

    if (bucket.timestamps.length >= options.max) {
      res.setHeader("Retry-After", String(Math.ceil(options.windowMs / 1000)));
      return next(new RateLimitError());
    }

    bucket.timestamps.push(now);
    buckets.set(key, bucket);
    res.setHeader("X-RateLimit-Limit", String(options.max));
    res.setHeader("X-RateLimit-Remaining", String(Math.max(0, options.max - bucket.timestamps.length)));
    return next();
  };
}

export const apiRateLimiter = createRateLimiter({ windowMs: 60_000, max: 180, keyPrefix: "api" });
export const mutationRateLimiter = createRateLimiter({ windowMs: 60_000, max: 90, keyPrefix: "mut" });
export const authRateLimiter = createRateLimiter({ windowMs: 60_000, max: 30, keyPrefix: "auth" });

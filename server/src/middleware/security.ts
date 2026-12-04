import type { NextFunction, Request, Response } from "express";
import { getEnv } from "../config/env.ts";

export function isOriginAllowed(origin: string | undefined, hostHeader: string | undefined): boolean {
  if (!origin) return true; // Same-origin or non-browser client
  const { IS_DEV, ALLOWED_ORIGINS } = getEnv();
  if (ALLOWED_ORIGINS.includes(origin)) return true;

  try {
    const parsed = new URL(origin);
    if (hostHeader && parsed.host === hostHeader) return true;
    if (IS_DEV && (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")) return true;
    if (parsed.hostname.endsWith(".run.app") || parsed.hostname.endsWith(".web.app")) return true;
  } catch {
    return false;
  }

  return false;
}

export function securityMiddleware(req: Request, res: Response, next: NextFunction) {
  const origin = req.headers.origin;
  const host = req.headers.host;

  if (origin && isOriginAllowed(origin, host)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With");
  }

  // Standard hardening headers without breaking AI Studio iframe embedding
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  return next();
}

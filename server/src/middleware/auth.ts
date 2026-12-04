import type { NextFunction, Request, Response } from "express";
import { getApp, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import firebaseConfig from "../../../firebase-applet-config.json" with { type: "json" };
import { AuthError } from "../utils/errors.ts";
import { logger } from "../utils/logger.ts";

export interface AuthenticatedUser {
  uid: string;
  email: string;
  name: string;
  emailVerified: boolean;
}

export type TokenVerifier = (token: string) => Promise<AuthenticatedUser>;

declare global {
  namespace Express {
    interface Request {
      authUser?: AuthenticatedUser;
    }
  }
}

let cachedDefaultVerifier: TokenVerifier | null = null;

function getDefaultVerifier(): TokenVerifier {
  if (cachedDefaultVerifier) return cachedDefaultVerifier;

  if (!firebaseConfig?.projectId || firebaseConfig.projectId === "remixed-project-id") {
    throw new Error("Firebase projectId is not configured in firebase-applet-config.json");
  }

  const adminApp = getApps().length
    ? getApp()
    : initializeApp({ projectId: firebaseConfig.projectId });
  const adminAuth = getAuth(adminApp);

  cachedDefaultVerifier = async (token: string): Promise<AuthenticatedUser> => {
    const decoded = await adminAuth.verifyIdToken(token);
    return {
      uid: decoded.uid,
      email: decoded.email ?? "",
      name: (decoded.name as string | undefined) || decoded.email?.split("@")[0] || "Player",
      emailVerified: Boolean(decoded.email_verified),
    };
  };

  return cachedDefaultVerifier;
}

export function createRequireAuth(customVerifier?: TokenVerifier) {
  const verify = customVerifier ?? getDefaultVerifier();

  return async (req: Request, _res: Response, next: NextFunction) => {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
      return next(new AuthError("Missing Bearer authorization token"));
    }

    const token = header.slice("Bearer ".length).trim();
    if (!token) {
      return next(new AuthError("Empty authorization token"));
    }

    try {
      const user = await verify(token);
      if (!user.uid) {
        return next(new AuthError("Invalid authentication subject"));
      }
      req.authUser = user;
      return next();
    } catch (err) {
      logger.warn("Token verification failed", {
        path: req.path,
        reason: err instanceof Error ? err.message : "unknown",
      });
      return next(new AuthError("Invalid or expired authentication token"));
    }
  };
}

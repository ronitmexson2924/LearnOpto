import type { NextFunction, Request, RequestHandler, Response } from "express";
import rateLimit, { ipKeyGenerator, type Options } from "express-rate-limit";
import { rateLimitConfig } from "../config/security";
import { AuthenticatedRequest } from "./authMiddleware";

const jsonMessage = (error: string) => ({ error });

/** Real client IP: Cloudflare sets CF-Connecting-IP; fall back to Express's req.ip. */
export const clientKey = (req: Request): string => {
  const cfIp = req.headers["cf-connecting-ip"];
  const ip = (typeof cfIp === "string" && cfIp) || req.ip || "unknown";
  return ipKeyGenerator(ip);
};

/**
 * Limiters are built on first use: Workers forbid timers at global scope, and the
 * in-memory store starts one. Counters are per instance, which is enough to blunt
 * bursts; the per-user daily quota in Postgres is the hard limit on AI usage.
 */
const lazyLimiter = (options: Partial<Options>): RequestHandler => {
  let handler: RequestHandler | null = null;
  return (req: Request, res: Response, next: NextFunction) => {
    handler ??= rateLimit({
      standardHeaders: true,
      legacyHeaders: false,
      keyGenerator: clientKey,
      validate: { trustProxy: false, xForwardedForHeader: false },
      ...options,
    });
    return handler(req, res, next);
  };
};

export const globalApiLimiter = lazyLimiter({
  windowMs: rateLimitConfig.globalWindowMs,
  limit: rateLimitConfig.globalMax,
  message: jsonMessage("Too many requests, please try again later"),
});

export const loginRateLimiter = lazyLimiter({
  windowMs: rateLimitConfig.loginWindowMs,
  limit: rateLimitConfig.loginMax,
  message: jsonMessage("Too many login attempts, please try again later"),
});

export const registrationRateLimiter = lazyLimiter({
  windowMs: rateLimitConfig.registrationWindowMs,
  limit: rateLimitConfig.registrationMax,
  message: jsonMessage("Too many registration attempts, please try again later"),
});

export const passkeyAuthenticationRateLimiter = lazyLimiter({
  windowMs: rateLimitConfig.passkeyAuthWindowMs,
  limit: rateLimitConfig.passkeyAuthMax,
  message: jsonMessage("Too many passkey authentication attempts, please try again later"),
});

export const geminiSearchRateLimiter = lazyLimiter({
  windowMs: rateLimitConfig.geminiSearchWindowMs,
  limit: rateLimitConfig.geminiSearchMax,
  keyGenerator: (req) => {
    const userId = (req as AuthenticatedRequest).userId;
    return userId ? `user:${userId}` : clientKey(req);
  },
  message: jsonMessage("Too many search requests, please try again later"),
});

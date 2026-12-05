import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes";
import searchRoutes from "./routes/searchRoutes";
import passkeyRoutes from "./routes/passkeyRoutes";
import resourceRoutes from "./routes/resourceRoutes";
import userRoutes from "./routes/userRoutes";
import recommendationRoutes from "./routes/recommendationRoutes";
import { globalApiLimiter } from "./middleware/rateLimiters";
import { appConfig } from "./config/security";
import { disconnectHolder, runWithPrisma } from "./lib/prisma";
import { runWithBackground } from "./lib/background";

export type DeferFn = (task: Promise<unknown>) => void;

/**
 * Builds the Express app. `defer` keeps the runtime alive for post-response work
 * (ctx.waitUntil on Workers).
 */
export const createApp = (defer: DeferFn = () => undefined) => {
  const app = express();
  app.set("trust proxy", appConfig.trustProxyHops);
  app.disable("x-powered-by");

  app.use(helmet());

  app.get(["/health", "/api/health"], (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  // Request scope: lazy DB client + background tasks, cleaned up after the response.
  app.use((req: Request, res: Response, next: NextFunction) => {
    const holder = {};
    const tasks: Promise<unknown>[] = [];
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      defer(
        (async () => {
          // Tasks may queue more tasks; drain until stable.
          let done = 0;
          while (done < tasks.length) {
            const upTo = tasks.length;
            await Promise.allSettled(tasks.slice(done, upTo));
            done = upTo;
          }
          await disconnectHolder(holder);
        })()
      );
    };
    res.on("finish", finish);
    res.on("close", finish);
    runWithPrisma(holder, () => runWithBackground(tasks, next));
  });

  app.use("/api/", globalApiLimiter);

  app.use(
    cors({
      origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean | string) => void) => {
        if (!origin) return callback(null, true);
        const cleaned = origin.replace(/\/+$/, "");
        if (appConfig.allowedOrigins.includes(cleaned)) {
          return callback(null, cleaned);
        }
        callback(null, false);
      },
      credentials: true,
    })
  );

  app.use(express.json({ limit: appConfig.jsonBodyLimit, strict: true }));
  app.use(cookieParser());

  app.use("/api/auth", authRoutes);
  app.use("/api/search", searchRoutes);
  app.use("/api/passkeys", passkeyRoutes);
  app.use("/api/resources", resourceRoutes);
  app.use("/api/user", userRoutes);
  app.use("/api/recommendations", recommendationRoutes);

  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  // JSON error handler (malformed JSON bodies, oversized payloads, unexpected errors)
  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = typeof err?.status === "number" ? err.status : 500;
    if (status >= 500) console.error("Unhandled error:", err);
    const message = err?.type === "entity.parse.failed" ? "Invalid JSON body" : err?.type === "entity.too.large" ? "Request body too large" : "Bad request";
    res.status(status).json({ error: status >= 500 ? "Internal server error" : message });
  });

  return app;
};

import { httpServerHandler } from "cloudflare:node";
import { waitUntil } from "cloudflare:workers";
import { createApp } from "./app";

if (!process.env.JWT_SECRET) {
  throw new Error("FATAL: JWT_SECRET is not configured (wrangler secret put JWT_SECRET).");
}
if (process.env.NODE_ENV === "production" && process.env.JWT_SECRET.length < 32) {
  throw new Error("FATAL: JWT_SECRET must be at least 32 characters in production.");
}

const PORT = 3000;
const app = createApp((task) => waitUntil(task));
app.listen(PORT);
const api = httpServerHandler({ port: PORT });

interface Env {
  ASSETS: Fetcher;
}

const CANONICAL_HOST = "learnopto.site";

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    // One canonical host, so cookies, passkeys (RP ID) and SEO all agree.
    if (url.hostname === `www.${CANONICAL_HOST}`) {
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname.startsWith("/api/") || url.pathname === "/api" || url.pathname === "/health") {
      return (api.fetch as any)(request, env, ctx);
    }

    // Everything else is the React app (static assets with SPA fallback).
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;

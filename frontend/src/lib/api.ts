const envApiUrl = import.meta.env.VITE_API_URL;

// The Cloudflare Worker serves both the app and /api on one origin, so production builds use
// relative "/api/..." URLs and the auth cookie is first-party. Local dev talks to `wrangler dev`.
// VITE_API_URL, when set, overrides both.
const defaultApiUrl = import.meta.env.DEV ? "http://localhost:8787" : "";

export const API_BASE_URL = (envApiUrl ?? defaultApiUrl).replace(/\/+$/, "");

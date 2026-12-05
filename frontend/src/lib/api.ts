const envApiUrl = import.meta.env.VITE_API_URL;

// The API is served from the same origin as the site ("/api/..."): in production by the
// same Cloudflare Worker, and in local dev through the Vite proxy (vite.config.ts), so the
// auth cookie is always first-party. VITE_API_URL, when set, overrides this.
export const API_BASE_URL = (envApiUrl ?? "").replace(/\/+$/, "");

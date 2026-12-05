# Deploying LearnOpto to Cloudflare

Everything runs in **one Cloudflare Worker** (`backend/wrangler.jsonc`):

- `/api/*` and `/health` → the Express API (running on Workers via `httpServerHandler`, `nodejs_compat`)
- everything else → the React build in `frontend/dist` (Workers static assets, SPA fallback)
- `www.learnopto.site` → 301 to `https://learnopto.site`

Because the site and API share an origin, the auth cookie is first-party (works on Safari/iOS/Brave)
and there is no CORS in production. The database is **Neon Postgres**, reached with Prisma 7 +
`@prisma/adapter-pg` (one connection per request).

## One-time setup

1. **Domain**: `learnopto.site` must be a zone in your Cloudflare account (nameservers at the
   registrar pointed to Cloudflare). Remove old A/CNAME records for `@` and `www` that point to
   Netlify/GoDaddy; Wrangler creates the custom-domain records on deploy.
2. **Database**: create a Neon project, copy the connection string (`?sslmode=require`), then:
   ```bash
   cd backend
   DATABASE_URL="postgresql://…" npx prisma migrate deploy
   ```
   For an existing database that was created with `prisma db push`, first mark the old migrations as
   applied: `npx prisma migrate resolve --applied <folder>` for each of the first three folders.
3. **Secrets** (from `backend/`):
   ```bash
   npx wrangler secret put DATABASE_URL
   npx wrangler secret put JWT_SECRET          # 32+ random characters
   npx wrangler secret put GEMINI_API_KEYS     # key1,key2,…
   npx wrangler secret put GOOGLE_CLIENT_ID
   npx wrangler secret put GOOGLE_CLIENT_SECRET
   npx wrangler secret put GITHUB_CLIENT_ID
   npx wrangler secret put GITHUB_CLIENT_SECRET
   npx wrangler secret put RESEND_API_KEY      # optional: login-alert emails
   ```
4. **OAuth redirect URIs**: Google Cloud Console and the GitHub OAuth app must list
   `https://learnopto.site/api/auth/google/callback` and `https://learnopto.site/api/auth/github/callback`.

## Deploy

```bash
cd frontend && npm ci && npm run build
cd ../backend && npm ci && npx wrangler deploy
```

## Local development

```bash
cd backend && cp .dev.vars.example .dev.vars   # point DATABASE_URL at a local Postgres
npx prisma migrate deploy && npm run dev          # http://localhost:8787 (API + built frontend)
cd ../frontend && npm run dev                     # http://localhost:8080, proxies /api to :8787
```

Tests: `cd backend && npm test`.

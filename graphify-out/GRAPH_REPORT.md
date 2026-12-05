# Graph Report - LearnOpto  (2026-12-05)

## Corpus Check
- 96 files · ~43,958 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 2, .example 1, .toml 1)

## Summary
- 766 nodes · 1634 edges · 52 communities (40 shown, 12 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 40 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5718c163`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- searchController.ts
- hooks/use-toast.ts
- cn
- authController.ts
- 20260613001739_security_and_schema_update/migration.sql
- passkeyController.ts
- recommendationEngine.ts
- dependencies
- requestValidation.ts
- compilerOptions
- security.ts
- Dashboard.tsx
- app.ts
- devDependencies
- generate-sitemap.mjs
- App.tsx
- Detailed findings and fixes
- 🎓 LearnOpto — AI-Powered Smart Learning Hub
- dependencies
- components.json
- AuthContext.tsx
- compilerOptions
- express
- backend/package.json
- devDependencies
- compilerOptions
- DESIGN.md
- use-theme.tsx
- compilerOptions
- eslint.config.js
- frontend/package.json
- scripts
- rateLimiters.ts
- worker.ts
- sonner.tsx
- scripts
- ProtectedRoute.tsx
- dotenv
- tailwindcss
- cookie-parser
- helmet
- pg@^8.23.1
- @prisma/adapter-pg
- @types/cookie-parser@^1.4.10
- @types/cors@^2.8.19
- @types/express@^5.0.6
- deps_temp_b1b9fcef/package.json

## God Nodes (most connected - your core abstractions)
1. `Button` - 29 edges
2. `ThemeToggle()` - 27 edges
3. `react` - 26 edges
4. `navigateTo()` - 26 edges
5. `reloadCurrentPage()` - 25 edges
6. `SEOHead()` - 23 edges
7. `cn()` - 23 edges
8. `lucide-react` - 22 edges
9. `express` - 20 edges
10. `compilerOptions` - 19 edges

## Surprising Connections (you probably didn't know these)
- `6. Render free-tier limits 🟠` --references--> `TemporaryStore`  [INFERRED]
  DEPLOYMENT_REPORT.md → backend/src/utils/temporaryStore.ts
- `logout()` --calls--> `navigateTo()`  [EXTRACTED]
  frontend/src/components/auth/AuthContext.tsx → frontend/src/lib/navigation.ts
- `SearchHistory_userId_createdAt_idx` --indexes--> `"SearchHistory"`  [EXTRACTED]
  backend/prisma/migrations/20261205091439_worker_auth_challenges_and_indexes/migration.sql → backend/prisma/migrations/20260613001739_security_and_schema_update/migration.sql
- `register()` --calls--> `background()`  [EXTRACTED]
  backend/src/controllers/authController.ts → backend/src/lib/background.ts
- `register()` --calls--> `sendValidationError()`  [EXTRACTED]
  backend/src/controllers/authController.ts → backend/src/utils/requestValidation.ts

## Import Cycles
- None detected.

## Communities (52 total, 12 thin omitted)

### Community 0 - "Button"
Cohesion: 0.11
Nodes (49): EnergyBurstProps, MatrixRainProps, JsonLd(), JsonLdProps, buildBreadcrumbSchema(), buildCourseSchema(), buildFAQSchema(), buildHowToSchema() (+41 more)

### Community 1 - "searchController.ts"
Cohesion: 0.09
Nodes (30): consumeDailySearchQuota(), deleteHistoryItem(), extractJsonArray(), fetchUrlHeaders(), findCachedSearch(), GeneratedResource, getHistory(), getHostnameForNetworkCheck() (+22 more)

### Community 2 - "hooks/use-toast.ts"
Cohesion: 0.09
Nodes (29): @simplewebauthn/browser@^13.3.0, getErrorMessage(), PasskeySetupModal(), handleCreatePasskey(), ToastActionElement, ToastProps, Action, ActionType (+21 more)

### Community 3 - "cn"
Cohesion: 0.14
Nodes (25): class-variance-authority@^0.7.1, ResourceCard(), ResourceCardProps, typeColors, typeLabels, Badge(), BadgeProps, badgeVariants (+17 more)

### Community 4 - "authController.ts"
Cohesion: 0.14
Nodes (29): clearOAuthStateCookie(), clientIp(), consumeOAuthState(), createOAuthState(), getReturnUrlFromRequest(), githubCallback(), githubLoginRedirect(), googleCallback() (+21 more)

### Community 5 - "20260613001739_security_and_schema_update/migration.sql"
Cohesion: 0.12
Nodes (28): "ResourceInteraction", ResourceInteraction_resourceUrl_idx, ResourceInteraction_userId_idx, "SavedResource", SavedResource_userId_idx, SavedResource_userId_url_key, "SearchHistory", SearchHistory_createdAt_idx (+20 more)

### Community 6 - "passkeyController.ts"
Cohesion: 0.18
Nodes (18): authenticateOptions(), authenticateVerify(), clearChallengeCookie(), consumeChallenge(), listPasskeys(), PasskeyAuthenticationVerifyRequest, passkeyChallengeStore, PasskeyRegistrationVerifyRequest (+10 more)

### Community 7 - "recommendationEngine.ts"
Cohesion: 0.19
Nodes (20): buildInterestProfile(), CandidateResource, DEFAULT_TOPICS, displayTopic(), normalizeTopic(), PeerSearch, recencyWeight(), recommendResources() (+12 more)

### Community 8 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, clsx@^2.1.1, date-fns@^3.6.0, framer-motion@^12.40.0, @hookform/resolvers@^3.10.0, lucide-react@^0.462.0, @radix-ui/react-slot@^1.2.3, @radix-ui/react-toast@^1.2.14 (+14 more)

### Community 9 - "requestValidation.ts"
Cohesion: 0.15
Nodes (18): deleteSavedResource(), getSavedResources(), logInteraction(), ResourceInteractionRequest, saveResource(), SaveResourceRequest, background(), BaseRule (+10 more)

### Community 10 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleDetection (+12 more)

### Community 11 - "security.ts"
Cohesion: 0.11
Nodes (10): allowedOrigins, appConfig, authConfig, authCookieSameSite, authCookieSecure, expectedOrigins, frontendUrl, passkeyConfig (+2 more)

### Community 12 - "Dashboard.tsx"
Cohesion: 0.12
Nodes (15): SearchBar, SearchBarProps, cardVariants, Dashboard(), getApiErrorMessage(), headerVariants, normalizeResourceType(), pageVariants (+7 more)

### Community 13 - "app.ts"
Cohesion: 0.15
Nodes (13): createApp(), DeferFn, pending, runWithBackground(), createPrismaClient(), current(), disconnectHolder(), Holder (+5 more)

### Community 14 - "devDependencies"
Cohesion: 0.11
Nodes (19): devDependencies, autoprefixer@^10.4.21, eslint@^9.32.0, @tailwindcss/typography@^0.5.16, @types/node@^22.19.21, @types/react@^18.3.23, @types/react-dom@^18.3.7, typescript@^5.8.3 (+11 more)

### Community 15 - "generate-sitemap.mjs"
Cohesion: 0.12
Nodes (13): __dirname, distPath, featureSlugs, publicPath, roadmapSlugs, staticRoutes, topicSlugs, urlEntries (+5 more)

### Community 16 - "App.tsx"
Cohesion: 0.20
Nodes (17): AboutCreator, AnimatedRoutes(), Dashboard, FAQ, FeatureDetail, Index, Login, normalizePath() (+9 more)

### Community 17 - "Detailed findings and fixes"
Cohesion: 0.11
Nodes (17): 1. Untracked files break the next deploy 🔴, 2. Apex domain DNS points partly to GoDaddy 🔴, 3. Cross-site auth cookie (login doesn't stick) 🔴, 4. CORS allows any origin with credentials 🔴 (security), 5. Missing `trust proxy` on Render 🟠, 6. Render free-tier limits 🟠, 7. Database migrations are inconsistent 🟡, 8. Other cleanup 🟡 (+9 more)

### Community 18 - "🎓 LearnOpto — AI-Powered Smart Learning Hub"
Cohesion: 0.11
Nodes (17): ⚡ AI Dashboard, 📡 API Reference, Backend, Database Migration, Environment Configuration, Frontend, 🚀 Getting Started, Installation & Setup (+9 more)

### Community 19 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, cors@^2.8.6, express@^5.2.1, express-rate-limit@^8.5.2, jsonwebtoken@^9.0.3, @prisma/client@^7.10.1, @simplewebauthn/server@^13.3.1, @types/jsonwebtoken@^9.0.10 (+9 more)

### Community 20 - "components.json"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, rsc, $schema (+8 more)

### Community 21 - "AuthContext.tsx"
Cohesion: 0.15
Nodes (13): @tanstack/react-query@^5.83.0, AuthContext, AuthContextType, UserProfile, hostOf(), logClick(), Props, RecommendationsPanel() (+5 more)

### Community 22 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleDetection, moduleResolution, noEmit (+7 more)

### Community 23 - "express"
Cohesion: 0.30
Nodes (9): getRecommendations(), getAnalytics(), getPreferences(), PreferencesRequest, updatePreferences(), AuthenticatedRequest, requireAuth(), router (+1 more)

### Community 24 - "backend/package.json"
Cohesion: 0.15
Nodes (12): author, bcryptjs@^3.0.3, @google/genai@^2.8.0, description, keywords, license, main, name (+4 more)

### Community 25 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, @cloudflare/workers-types@^5.20261203.1, nodemon@^3.1.14, ts-node@^10.9.2, @types/pg@^8.23.1, vitest@^5.1.2, wrangler@^4.171.0, @cloudflare/workers-types (+5 more)

### Community 26 - "compilerOptions"
Cohesion: 0.15
Nodes (12): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, lib, module, moduleResolution, noEmit, skipLibCheck (+4 more)

### Community 27 - "DESIGN.md"
Cohesion: 0.15
Nodes (12): Brand & Style, Buttons, Cards, Chips & Tags, Colors, Components, Elevation & Depth, Inputs & Fields (+4 more)

### Community 28 - "use-theme.tsx"
Cohesion: 0.15
Nodes (8): App(), AuthProvider(), logout(), Theme, ThemeProvider(), ThemeProviderContext, ThemeProviderProps, ThemeProviderState

### Community 29 - "compilerOptions"
Cohesion: 0.17
Nodes (11): compilerOptions, allowJs, baseUrl, noImplicitAny, noUnusedLocals, noUnusedParameters, paths, skipLibCheck (+3 more)

### Community 30 - "eslint.config.js"
Cohesion: 0.18
Nodes (10): @eslint/js@^9.32.0, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.38.0, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh (+2 more)

### Community 31 - "frontend/package.json"
Cohesion: 0.18
Nodes (10): react-dom@^18.3.1, postcss@^8.5.6, @vitejs/plugin-react@^6.0.5, name, private, type, version, postcss (+2 more)

### Community 32 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, deploy, dev, generate, migrate:deploy, postinstall, test (+1 more)

### Community 33 - "rateLimiters.ts"
Cohesion: 0.32
Nodes (6): rateLimitConfig, clientKey(), geminiSearchRateLimiter, globalApiLimiter, lazyLimiter(), passkeyAuthenticationRateLimiter

### Community 34 - "worker.ts"
Cohesion: 0.29
Nodes (3): api, app, Env

### Community 35 - "sonner.tsx"
Cohesion: 0.29
Nodes (6): next-themes@^0.3.0, sonner@^1.7.4, Toaster(), ToasterProps, next-themes, sonner

### Community 36 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, build:dev, dev, lint, preview

### Community 37 - "ProtectedRoute.tsx"
Cohesion: 0.47
Nodes (5): useAuth(), GuestRoute(), GuestRouteProps, ProtectedRoute(), ProtectedRouteProps

### Community 38 - "dotenv"
Cohesion: 0.40
Nodes (4): dotenv@^17.4.2, prisma@^7.10.1, dotenv, prisma

### Community 39 - "tailwindcss"
Cohesion: 0.40
Nodes (4): tailwindcss-animate@^1.0.7, tailwindcss@^3.4.17, tailwindcss, tailwindcss-animate

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Button` to `hooks/use-toast.ts`, `cn`, `ProtectedRoute.tsx`, `dependencies`, `Dashboard.tsx`, `App.tsx`, `AuthContext.tsx`, `use-theme.tsx`, `frontend/package.json`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.10596491228070175 - nodes in this community are weakly interconnected._
- **Why does `express` connect `express` to `searchController.ts`, `rateLimiters.ts`, `authController.ts`, `passkeyController.ts`, `requestValidation.ts`, `security.ts`, `app.ts`, `dependencies`, `backend/package.json`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Should `searchController.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08658536585365853 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Button` to `hooks/use-toast.ts`, `cn`, `ProtectedRoute.tsx`, `dependencies`, `Dashboard.tsx`, `App.tsx`, `AuthContext.tsx`, `frontend/package.json`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `hooks/use-toast.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09243697478991597 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.13725490196078433 - nodes in this community are weakly interconnected._
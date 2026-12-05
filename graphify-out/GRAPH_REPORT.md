# Graph Report - LearnOpto  (2026-12-05)

## Corpus Check
- Corpus is ~39,223 words - fits in a single context window. You may not need a graph.

## Summary
- 715 nodes · 1521 edges · 60 communities (42 shown, 18 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 87 edges (avg confidence: 0.83)
- Token cost: 314,263 input · 0 output

## Community Hubs (Navigation)
- SEO Structured Data
- Resources & User APIs
- App Routing & Pages
- AI Search & Link Validation
- Frontend Auth & Search UI
- OAuth Auth Controller
- Passkey (WebAuthn) Auth
- SEO Meta & Sitemap
- Frontend Runtime Deps
- Frontend TS Config
- Frontend Dev Tooling
- Security Config
- Toast Notifications
- shadcn Config
- Visual Effects & Badges
- Resource Cards
- Vite Node TS Config
- Backend Package Manifest
- Express App & Rate Limits
- Frontend Package Manifest
- Backend Runtime Deps
- Deployment Diagnosis Findings
- Product Overview (README)
- Dashboard UI (screenshot)
- Neo-Brutalist Design System
- Toast Primitives
- Frontend TS Base Config
- Backend TS Config
- ESLint Config
- Login Page (screenshot)
- Landing Page (screenshot)
- Neo-Brutalist Landing Mockup
- Login Mockup & Crawl Policy
- Passkey Frontend Hooks
- Discover Mockup
- Root Prisma Manifest
- Vite Build Config
- Frontend Scripts
- Backend Scripts
- Analytics & History Docs
- Tailwind Setup
- Gemini Key Rotation
- bcrypt dep
- cors dep
- express-rate-limit dep
- google-auth-library dep
- helmet dep
- jsonwebtoken dep
- nodemailer dep
- prisma CLI dep
- prisma client dep
- simplewebauthn dep
- cookie-parser types
- express types
- jsonwebtoken types
- node types
- Temp deps manifest
- PostCSS Config

## God Nodes (most connected - your core abstractions)
1. `Button` - 29 edges
2. `ThemeToggle()` - 27 edges
3. `react` - 26 edges
4. `navigateTo()` - 25 edges
5. `reloadCurrentPage()` - 25 edges
6. `SEOHead()` - 23 edges
7. `cn()` - 23 edges
8. `lucide-react` - 21 edges
9. `compilerOptions` - 19 edges
10. `express` - 17 edges

## Surprising Connections (you probably didn't know these)
- `Fallback OG/Twitter meta tags` --conceptually_related_to--> `Finding 8: Other cleanup (prisma version mismatch, netlify.toml, apex vs www)`  [INFERRED]
  frontend/index.html → DEPLOYMENT_REPORT.md
- `Sitemap https://learnopto.site/sitemap.xml` --conceptually_related_to--> `Finding 8: Other cleanup (prisma version mismatch, netlify.toml, apex vs www)`  [INFERRED]
  frontend/public/robots.txt → DEPLOYMENT_REPORT.md
- `CURATED_FEED.LOG resource cards` --conceptually_related_to--> `AI-Driven Resource Curation`  [INFERRED]
  docs/stitch_neo_brutalist_image_redesign/discover_resources_learnopto/code.html → README.md
- `Why Choose LearnOpto bento cards` --conceptually_related_to--> `AI-Driven Resource Curation`  [INFERRED]
  docs/stitch_neo_brutalist_image_redesign/learnopto_elite_neo_brutalist_redesign/code.html → README.md
- `Neo-Brutalist & Modern UI` --conceptually_related_to--> `Elite Neo-Brutalist System`  [INFERRED]
  README.md → docs/stitch_neo_brutalist_image_redesign/elite_neo_brutalist_system/DESIGN.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Same-origin API proxy fix for cross-site auth** — deployment_report_cross_site_auth_cookie, deployment_report_netlify_api_proxy, frontend_public_redirects, frontend_src_lib_api, deployment_report_vite_api_url [EXTRACTED 1.00]
- **Stitch mockups implement Elite Neo-Brutalist System tokens** — docs_stitch_neo_brutalist_image_redesign_elite_neo_brutalist_system_design_elite_neo_brutalist_system, docs_stitch_neo_brutalist_image_redesign_discover_resources_learnopto_code_tailwind_config, docs_stitch_neo_brutalist_image_redesign_learnopto_elite_neo_brutalist_redesign_code_tailwind_config, docs_stitch_neo_brutalist_image_redesign_log_in_learnopto_code_tailwind_config, docs_stitch_neo_brutalist_image_redesign_elite_neo_brutalist_system_design_block_shadow [INFERRED 0.85]
- **SEO / crawler surface (OG meta, sitemap, robots)** — frontend_index_fallback_og_meta, frontend_public_robots_robots_txt, frontend_scripts_generate_sitemap, frontend_scripts_prerender_seo, deployment_report_og_image_png [INFERRED 0.75]
- **Core value proposition: AI-curated, validated multi-format resources** — docs_images_landing_page_gemini_2_5, docs_images_landing_page_link_validation, docs_images_landing_page_ai_resource_curation, docs_images_landing_page_resource_types [INFERRED 0.85]
- **LearnOpto feature pillars** — docs_images_log_in_page_ai_curated_resources, docs_images_log_in_page_personal_library, docs_images_log_in_page_track_progress [EXTRACTED 1.00]
- **Right sidebar: personalization and history** — docs_images_dashboard_create_new_entry, docs_images_dashboard_search_history, docs_images_dashboard_activity_analytics, docs_images_dashboard_format_preferences [EXTRACTED 1.00]
- **Search to curated results flow** — docs_images_dashboard_hero_search, docs_images_dashboard_ai_resource_curation, docs_images_dashboard_format_filter_tabs, docs_images_dashboard_resource_card [INFERRED 0.85]

## Communities (60 total, 18 thin omitted)

### Community 0 - "SEO Structured Data"
Cohesion: 0.15
Nodes (42): JsonLd(), JsonLdProps, buildBreadcrumbSchema(), buildCourseSchema(), buildFAQSchema(), buildHowToSchema(), buildOrganizationSchema(), buildSoftwareApplicationSchema() (+34 more)

### Community 1 - "Resources & User APIs"
Cohesion: 0.12
Nodes (27): deleteSavedResource(), getSavedResources(), logInteraction(), ResourceInteractionRequest, saveResource(), SaveResourceRequest, getAnalytics(), getPreferences() (+19 more)

### Community 2 - "App Routing & Pages"
Cohesion: 0.10
Nodes (28): AboutCreator, AnimatedRoutes(), App(), Dashboard, FAQ, FeatureDetail, Index, Login (+20 more)

### Community 3 - "AI Search & Link Validation"
Cohesion: 0.10
Nodes (22): consumeDailySearchQuota(), deleteHistoryItem(), fetchUrlHeaders(), GeneratedResource, getHistory(), getHostnameForNetworkCheck(), isBlockedHostname(), isBlockedIpv4Address() (+14 more)

### Community 4 - "Frontend Auth & Search UI"
Cohesion: 0.10
Nodes (22): AuthContext, AuthContextType, useAuth(), UserProfile, GuestRouteProps, ProtectedRouteProps, SearchBar, SearchBarProps (+14 more)

### Community 5 - "OAuth Auth Controller"
Cohesion: 0.19
Nodes (22): authConfig, clearOAuthStateCookie(), consumeOAuthState(), createOAuthState(), getReturnUrlFromRequest(), githubCallback(), githubLoginRedirect(), googleCallback() (+14 more)

### Community 6 - "Passkey (WebAuthn) Auth"
Cohesion: 0.15
Nodes (19): authenticateOptions(), authenticateVerify(), clearChallengeCookie(), consumeChallenge(), listPasskeys(), PasskeyAuthenticationVerifyRequest, passkeyChallengeStore, PasskeyRegistrationVerifyRequest (+11 more)

### Community 7 - "SEO Meta & Sitemap"
Cohesion: 0.10
Nodes (19): frontend/public/og-image.png, Inter, Fallback OG/Twitter meta tags, frontend/index.html entry, SEOHead component, site.webmanifest, __dirname, distPath (+11 more)

### Community 8 - "Frontend Runtime Deps"
Cohesion: 0.09
Nodes (23): dependencies, class-variance-authority@^0.7.1, date-fns@^3.6.0, framer-motion@^12.40.0, lucide-react@^0.462.0, next-themes@^0.3.0, @radix-ui/react-slot@^1.2.3, @radix-ui/react-toast@^1.2.14 (+15 more)

### Community 9 - "Frontend TS Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleDetection (+12 more)

### Community 10 - "Frontend Dev Tooling"
Cohesion: 0.11
Nodes (19): devDependencies, autoprefixer@^10.4.21, eslint@^9.32.0, postcss@^8.5.6, @tailwindcss/typography@^0.5.16, @types/node@^22.19.21, @types/react@^18.3.23, @types/react-dom@^18.3.7 (+11 more)

### Community 11 - "Security Config"
Cohesion: 0.11
Nodes (8): allowedOrigins, authCookieSameSite, authCookieSecure, expectedOrigins, frontendUrl, passkeyConfig, searchQuotaConfig, TRUST_PROXY_HOPS config

### Community 12 - "Toast Notifications"
Cohesion: 0.16
Nodes (16): ToastActionElement, ToastProps, Action, ActionType, actionTypes, addToRemoveQueue(), dispatch(), genId() (+8 more)

### Community 13 - "shadcn Config"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, rsc, $schema (+8 more)

### Community 14 - "Visual Effects & Badges"
Cohesion: 0.14
Nodes (7): EnergyBurstProps, MatrixRainProps, Badge(), BadgeProps, badgeVariants, TooltipContent, react

### Community 15 - "Resource Cards"
Cohesion: 0.30
Nodes (13): ResourceCard(), ResourceCardProps, typeColors, typeLabels, Card, CardContent, CardDescription, CardHeader (+5 more)

### Community 16 - "Vite Node TS Config"
Cohesion: 0.12
Nodes (15): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleDetection, moduleResolution, noEmit (+7 more)

### Community 17 - "Backend Package Manifest"
Cohesion: 0.15
Nodes (14): author, description, devDependencies, nodemon@^3.1.14, ts-node@^10.9.2, keywords, license, main (+6 more)

### Community 18 - "Express App & Rate Limits"
Cohesion: 0.18
Nodes (11): appConfig, rateLimitConfig, me(), app, server, globalApiLimiter, loginRateLimiter, registrationRateLimiter (+3 more)

### Community 19 - "Frontend Package Manifest"
Cohesion: 0.13
Nodes (14): clsx@^2.1.1, @hookform/resolvers@^3.10.0, react-hook-form@^7.61.1, @simplewebauthn/browser@^13.3.0, zod@^3.25.76, name, private, type (+6 more)

### Community 20 - "Backend Runtime Deps"
Cohesion: 0.14
Nodes (14): dependencies, cookie-parser@^1.4.7, dotenv@^17.4.2, express@^5.2.1, @types/bcrypt@^6.0.0, @types/cors@^2.8.19, @types/nodemailer@^8.0.1, typescript@5.5 (+6 more)

### Community 21 - "Deployment Diagnosis Findings"
Cohesion: 0.20
Nodes (8): LearnOpto Deployment Diagnosis Report, Netlify (frontend hosting), frontend/netlify.toml (proposed), Recommended order of fixes, Render (backend hosting), Render environment checklist, VITE_API_URL env var, frontend/public/_redirects

### Community 22 - "Product Overview (README)"
Cohesion: 0.19
Nodes (10): Neon Postgres, Why Choose LearnOpto bento cards, AI-Driven Resource Curation, Backend stack (Node/Express, Prisma, WebAuthn, JWT, Helmet, Zod), Backend .env configuration, Frontend stack (React 18, Vite, Tailwind, shadcn/ui, React Query), Google Gemini (gemini-2.5-flash), LearnOpto — AI-Powered Smart Learning Hub (+2 more)

### Community 23 - "Dashboard UI (screenshot)"
Cohesion: 0.27
Nodes (13): Activity Analytics (Searches/Saved/Viewed), AI-Powered Resource Curation, Authenticated Session (Log out), Saved Resources / Bookmarks, Create New Entry Button, Dark Theme with Green Accent and Theme Toggle, Format Filter Tabs (All/Video/Audio/Docs/Course), Format Preferences (weight types in AI curation) (+5 more)

### Community 24 - "Neo-Brutalist Design System"
Cohesion: 0.24
Nodes (11): Tailwind config (design tokens), Color Palette, Components (buttons, inputs, cards, chips, lists), Elite Neo-Brutalist System, Hanken Grotesk, JetBrains Mono, Primary Electric Green (#00FF66), Typography (Hanken Grotesk / Inter / JetBrains Mono) (+3 more)

### Community 25 - "Toast Primitives"
Cohesion: 0.37
Nodes (10): CardFooter, Toast, ToastAction, ToastClose, ToastDescription, ToastTitle, toastVariants, ToastViewport (+2 more)

### Community 26 - "Frontend TS Base Config"
Cohesion: 0.17
Nodes (11): compilerOptions, allowJs, baseUrl, noImplicitAny, noUnusedLocals, noUnusedParameters, paths, skipLibCheck (+3 more)

### Community 27 - "Backend TS Config"
Cohesion: 0.18
Nodes (10): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, module, outDir, rootDir, skipLibCheck, strict (+2 more)

### Community 28 - "ESLint Config"
Cohesion: 0.22
Nodes (11): AI-Curated Resources, Dark Theme with Green Accent + Theme Toggle, Continue with GitHub, Continue with Google, Legal Footer (Privacy Policy, Terms of Service, About Creator), OAuth-only Sign-in (Google, GitHub), Personal Library, Log-in Page Screenshot (+3 more)

### Community 29 - "Login Page (screenshot)"
Cohesion: 0.18
Nodes (10): @eslint/js@^9.32.0, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.38.0, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh (+2 more)

### Community 30 - "Landing Page (screenshot)"
Cohesion: 0.31
Nodes (10): AI Curation of High-Density Learning Resources, CTAs: Start Learning Free / About the Vision, Dark Theme with Green Accent Design System, Gemini 2.5 AI, Hero Section: Master any subject, faster., Real-Time Link Validation, Resource Types (YouTube, Podcasts, Official Docs, Online Courses), Landing Page Screenshot (+2 more)

### Community 31 - "Neo-Brutalist Landing Mockup"
Cohesion: 0.24
Nodes (8): neo-brutal-shadow class, CTA section (Build My Curriculum), Hero section with DISCOVER search, LEARNOPTO - Elite AI Learning Platform (landing mockup), neo-card-shadow hover class, Platform stats section, Search bar focus block-shadow script, /api/search endpoints

### Community 32 - "Login Mockup & Crawl Policy"
Cohesion: 0.25
Nodes (9): Core Credentials email input, Log in with Google button, Login | LEARNOPTO (mockup), neo-shadow / btn-hover-effect classes, Disallow /api/auth/ and /dashboard, robots.txt crawler policy, Sitemap https://learnopto.site/sitemap.xml, /api/auth endpoints (register, login, logout, me) (+1 more)

### Community 33 - "Passkey Frontend Hooks"
Cohesion: 0.42
Nodes (7): getErrorMessage(), PasskeySetupModal(), fetchJSON(), useAuthenticatePasskey(), usePasskeys(), useRegisterPasskey(), useRemovePasskey()

### Community 34 - "Discover Mockup"
Cohesion: 0.33
Nodes (7): CMD+K focus shortcut script, Query database search input (CMD+K), CURATED_FEED.LOG resource cards, LEARNOPTO | Discover Resources (mockup), REL_SCORE relevance score, Scanline effect overlay, TopNavBar

### Community 35 - "Root Prisma Manifest"
Cohesion: 0.38
Nodes (6): dependencies, @prisma/client@^7.8.0, devDependencies, prisma@^7.8.0, prisma, @prisma/client

### Community 36 - "Vite Build Config"
Cohesion: 0.33
Nodes (4): getTransporter(), SendLoginAlertOptions, GET /health route, TemporaryStore (in-memory OAuth state / passkey challenges)

### Community 37 - "Frontend Scripts"
Cohesion: 0.33
Nodes (4): vite@^8.2.0, @vitejs/plugin-react-swc@^4.3.3, vite, @vitejs/plugin-react-swc

### Community 38 - "Backend Scripts"
Cohesion: 0.33
Nodes (6): scripts, build, build:dev, dev, lint, preview

### Community 39 - "Analytics & History Docs"
Cohesion: 0.40
Nodes (5): scripts, build, dev, migrate:deploy, start

### Community 40 - "Tailwind Setup"
Cohesion: 0.50
Nodes (5): Sidebar: Recent Activity, Saved Curriculums, System Status, API Reference, Learning Analytics & History, /api/resources saved endpoints, /api/user analytics & preferences endpoints

### Community 41 - "Gemini Key Rotation"
Cohesion: 0.40
Nodes (4): tailwindcss-animate@^1.0.7, tailwindcss@^3.4.17, tailwindcss, tailwindcss-animate

## Ambiguous Edges - Review These
- `authController.ts` → `TemporaryStore (in-memory OAuth state / passkey challenges)`  [AMBIGUOUS]
  DEPLOYMENT_REPORT.md · relation: shares_data_with
- `Shapes (0 radius, 1px/2px strokes)` → `Tailwind config (design tokens)`  [AMBIGUOUS]
  docs/stitch_neo_brutalist_image_redesign/discover_resources_learnopto/code.html · relation: conceptually_related_to
- `Hero Topic Search Bar (What do you want to learn today?)` → `Create New Entry Button`  [AMBIGUOUS]
  docs/images/dashboard.png · relation: conceptually_related_to

## Knowledge Gaps
- **21 isolated node(s):** `Render environment checklist`, `Recommended order of fixes`, `Frontend stack (React 18, Vite, Tailwind, shadcn/ui, React Query)`, `Backend .env configuration`, `Hanken Grotesk` (+16 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 225 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Netlify /api/* proxy to Render (same-origin API)` connect `Deployment Diagnosis Findings` to `Resource Cards`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **What connects `Render environment checklist`, `Recommended order of fixes`, `Frontend stack (React 18, Vite, Tailwind, shadcn/ui, React Query)` to the rest of the system?**
  _21 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Resources & User APIs` be split into smaller, more focused modules?**
  _Cohesion score 0.11596638655462185 - nodes in this community are weakly interconnected._
- **Why does `frontend/index.html entry` connect `SEO Meta & Sitemap` to `App Routing & Pages`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **Should `App Routing & Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.10160427807486631 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `authController.ts` and `TemporaryStore (in-memory OAuth state / passkey challenges)`?**
  _Edge tagged AMBIGUOUS (relation: shares_data_with) - confidence is low._
- **What is the exact relationship between `Shapes (0 radius, 1px/2px strokes)` and `Tailwind config (design tokens)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
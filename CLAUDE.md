# Project rules: YOUR COASTAL KITCHEN (Next.js App Router + Drizzle/libSQL (SQLite/Turso) + Tailwind)

Follow the production-web-builder standards. The owner is not a programmer: you are responsible for security and quality by default.

## Map
- Public site: `app/page.tsx` assembles the chapters in `components/sections/*` (Hero, Story, Menu, Cooking, FindUs),
  with `components/layout/*` (SiteHeader, SiteFooter, FloatingWhatsApp, SiteAnalytics) and `components/menu/*` (DishEntry, MenuShowcase, DishPhoto, PortionPicker, DietMark, SpiceMeter).
- Words on the site: `config/content.ts`. Brand/contact/location/hours/site photos and photo credits: `config/brand.ts`.
- Menu data: database, managed at `/admin`. Public menu reads it via `lib/data/menu.ts`. Dishes have an optional Kannada name (`name_kannada`).
- Admin pages: `app/admin/(panel)/*` (each page calls `requireAdminPage()` itself — layouts alone do NOT protect pages in Next.js). The dish preview renders the public `DishEntry`, so keep them in sync.
- Admin API: `app/api/admin/*`, always wrapped in `adminRoute()` (same-origin check + session check + safe errors).
- Data access: `lib/data/*.ts`. Validation: `lib/admin/schemas.ts` (zod, `.strict()`, shared by forms and API).
- Auth: `lib/auth/*` (scrypt hashes, random session tokens stored hashed, httpOnly cookie, DB-backed login rate limit).
- Photos: `lib/storage.ts` (Vercel Blob if `BLOB_STORE_ID` (OIDC) or `BLOB_READ_WRITE_TOKEN`, else `UPLOAD_DIR` served by `app/media/[name]`). Uploads are re-encoded by sharp.
  Bundled dish photos under `/images/` are stand-ins and show "Serving suggestion" (`lib/stand-in.ts`); uploaded photos never do.
  Ingredient cut-outs (`public/images/ingredients/`, `ingredients` + `dishIngredients` in `config/brand.ts`) float via `components/ui/Ingredient.tsx`; only list ingredients that are really in a dish.
  Free-licence photos need a `credit` (author, licence, link, changes) — the footer lists credits for photos in use (`lib/photo-credits.ts`).
- Schema: `lib/db/schema.ts` → `npm run db:generate` → migration in `drizzle/` → `npm run db:setup`.
  `scripts/db-setup.ts` one-time steps only ever ADD (new dishes, empty Kannada names); never overwrite what the owner edited.
- Privacy page: `app/privacy/page.tsx` — update it whenever a new third-party service is added.

## Design system (approved Phase 1 proposal "Coast to Kerb")
- Colours are Tailwind tokens in `app/globals.css`: kadai (charcoal), coco (ivory), leaf / leaf-deep (green), brass, chilli. Admin keeps its old tokens (forest, gold, cream…).
  Chilli is for icons/dots only on dark grounds (`chilli-bright` for icons). Check WCAG AA contrast for any new text colour.
- Fonts: Fraunces (`.display`, headlines, dish names, prices) and Anek Kannada (text, `.label` signboard labels, Kannada). Two families only.
- Avoid template tells: no eyebrow label + line above every heading, no gold/italic word in every title, no centred everything, no glowing rounded cards, no icon-grid of generic claims.
- One ornament only: the wave-and-tile line (`components/ui/TileLine.tsx`).
- Never invent dishes, ingredients, prices, awards, history or claims. Draft copy must be marked for the owner to confirm.

## Motion (Phase 3, built)
- `components/motion/SiteMotion.tsx` loads `components/motion/runtime.ts` after the page appears (keeps the first load small).
  The runtime sets up Lenis (mouse/trackpad only) and runs the scenes in `lib/motion/scenes.ts` inside `gsap.matchMedia()`.
- Scenes are attached by data attributes: `data-rise` (line reveal), `data-ink`, `data-curtain`, `data-depth`, `data-hero-*`,
  `data-strip-section/-pin/-frame/-word/-progress`, `data-wordmark`, `data-magnetic`, `data-intro*`, `data-window` (chapter opens out of a rounded window), `data-float` (ingredients).
- Hero (Version B, approved 1 Dec 2026): Sukka plate cut-out on charcoal with floating ingredients; menu frame brings each dish's ingredients.
- Shy nav and curtain phone menu (SiteHeader) and the menu photo wipe (MenuShowcase) are CSS transitions.
- Rules: start from the visible state (never hide content unless JS takes over); the opening scene's early hiding (`intro-pending`, app/layout.tsx)
  has a 3.5 s safety timeout; everything is off under `prefers-reduced-motion`; no sideways scrolling on phones.

## Security (never break)
- No secrets in client code; `NEXT_PUBLIC_*` only for public values.
- Every admin route/page checks the session on the server. No public sign-up; admins via `npm run admin:create`.
- SQL only through Drizzle (parameterized). LIKE searches escape `%`/`_`.
- Never `dangerouslySetInnerHTML` with admin text, except JSON-LD with `<` escaped (see `components/StructuredData.tsx`).
- Prices are integer paise. Never floats.
- Never log passwords, tokens, cookies or full request bodies.

## Workflow
- Smallest change; touch only needed files. Destructive schema changes: stop and explain.
- Run before pushing: `npx tsc --noEmit`, `npm test`, `npm run build && npm run test:api`.
- Add/adjust tests in `tests/` for every new route or field (401, validation 400, happy path).
- Explain changes to the owner in plain English.

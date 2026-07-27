# Client demo stability audit — Phase 1 (reliability only)

**Date:** July 27, 2026
**Scope:** Stability, deployment and performance only. No redesign, no color changes, no translation, no unnecessary component rebuilds (per instructions). Stopped before Phase 2 (English translation / premium redesign).

---

## 1. Exact cause of the Cloudflare 1102 errors

Two independent, compounding problems were found in the repository. Both are evidence-backed (file contents, `next build` output, `package-lock.json`), not guessed. The live Cloudflare Workers deployment configuration itself is **not part of this repository** (see §6), so the exact adapter behavior could not be inspected directly — the findings below are the reproducible, code-level causes that are consistent with every symptom reported.

### 1a. Next.js Image Optimization requires `sharp`, which cannot run on Cloudflare Workers

- `node_modules/next/package.json` lists `sharp` as an **optionalDependency of `next` itself** (`"sharp": "^0.34.5"`), automatically pulled in as a platform-specific native binary whenever `npm install` runs on a given OS/CPU.
- `node_modules/next/dist/server/image-optimizer.js` calls `require('sharp')` to service every `/_next/image` request. `sharp` is a native Node.js addon (libvips bindings) — it cannot execute inside Cloudflare Workers' V8-isolate runtime, which has no native addon / `dlopen` support.
- The project had **no `images` configuration** in `next.config.ts` (empty config) and no custom Cloudflare-compatible image loader. This means every `<Image>` on the site was relying on the built-in, sharp-powered optimizer.
- Several source photos were extremely large: `cake-05.jpg` was **3024×4015 (12.1 MP, 1.35 MB)**, `cake-06.jpg` **3072×4096 (12.6 MP, 536 KB)**, `cake-03.jpg` **3024×4032 (12.2 MP, 688 KB)**, `cake-02.jpg` **3024×3024 (9.1 MP, 563 KB)**. The site logo (`amour-du-cake-logo.png`, 1254×1254, **1.82 MB**, no alpha) was rendered with `priority` (eager, blocking) on **every single page** via `SiteHeader`, and again via `SiteFooter`, despite being displayed at ~40–56px.
- Whatever Cloudflare mechanism is fronting this Worker (see §6) either (a) fails to run `sharp` and falls back to a much slower WASM image codec bundled for exactly this scenario (Next 16 ships `@img/sharp-wasm32` as an installable target — `Module 'sharp' not found. Please run npm install --cpu=wasm32 sharp`), or (b) attempts the native path and errors. Decoding/resizing a 9–12 MP JPEG synchronously inside a single Worker invocation, especially through a non-native codec, is exactly the kind of workload that exhausts Cloudflare's per-request CPU/memory budget and produces **Error 1102 ("Worker exceeded resource limits")** rather than a generic exception (1101).
- This explains **all three reported symptoms** with one root cause:
  - Hero/catalogue images appearing as blank placeholders for several seconds → slow, but survivable, on-the-fly resize of moderately large files.
  - `/creations/lilas-fleurs-fraiches` (the "lilas" product, using `cake-02.jpg`, 9.1 MP) hard-crashing with 1102 → the resize finally exceeded the CPU/memory ceiling on a cache-miss.
  - `/commander` intermittently crashing even though that route renders no product photos in its initial view → the 1.82 MB logo is `priority`-loaded on **every** page including `/commander`, so a cold cache-miss for that single asset could independently trigger the same resource-limit failure regardless of which route the visitor lands on first.

### 1b. `/commander` and `/creations` were forced into per-request dynamic rendering for no functional reason

`next build` (baseline, before any fix) showed:

```
├ ƒ /commander
├ ƒ /creations
├ ● /creations/[slug]   (already static — generateStaticParams present)
```

`ƒ` = server-rendered on demand for every request. Both `commander/page.tsx` and `creations/page.tsx` were `async` Server Components that `await`ed the `searchParams` prop, which forces Next to treat the whole route as dynamic. In both cases this was **redundant**: the corresponding client components (`CreationsCatalog`, and now `OrderStepper`) already read the same query parameter themselves via `useSearchParams()`. The server-side read only duplicated data the client already had.

This matters because these are precisely the two routes the client reported as failing outright (`/commander`, and one `/creations/[slug]` page — the catalogue listing `/creations` itself was also dynamic and at risk). Dynamic SSR routes depend on the Cloudflare deployment correctly running a Next.js request-handling runtime on every hit; **no Cloudflare adapter, `wrangler.toml`, or runtime declaration exists anywhere in this repository** (see §6), so this per-request code path could not be exercised or verified against the real Workers environment at all — it was pure exposure with no corresponding proof of support.

### What was ruled out

- No infinite loops, unbounded recursion, or expensive request-time computation in `src/data/*.ts` or the product/category helpers (read and reviewed in full).
- No API route handlers, no `middleware`/`proxy` file, no Server Actions (`"use server"`) anywhere in `src/` — confirmed via search.
- `npm run lint`, `npx tsc --noEmit`, and `next build` all passed cleanly both before and after the fix — this was never a type error or lint-level bug.
- Async Request API usage (`params`, `searchParams`) already correctly `await`ed everywhere per the Next 16 breaking-change rules (checked against `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md`).

---

## 2. Files changed

| File | Change |
|---|---|
| `next.config.ts` | Added `images.unoptimized: true` with a comment explaining why (sharp/Workers incompatibility). |
| `src/data/hero.ts` | All 4 hero slides now point at their pre-compressed `.webp` file (2 were already switched by prior work; `fashion` and `lamborghini` were finished here). Updated the stale doc-comment. |
| `src/components/SiteHeader.tsx` | Logo now points at the new 256×256 WebP (13.4 KB) instead of the 1254×1254 PNG (1.82 MB). |
| `src/components/SiteFooter.tsx` | Same logo fix; also made explicitly `loading="lazy"` (footer, below the fold). |
| `public/images/logo/amour-du-cake-logo.webp` | New, generated from the original PNG via `sharp` (256×256, quality 90). |
| `public/images/logo/amour-du-cake-logo.png` | Deleted (1.82 MB, no longer referenced anywhere). |
| `public/images/hero/hero-fashion-cake.jpg`, `hero-lamborghini-cake.jpg` | Deleted — superseded by the already-generated `.webp` (same treatment already applied to the other two hero photos by prior uncommitted work). |
| `src/app/creations/page.tsx` | Removed the `async`/`searchParams` server-side read (redundant with `CreationsCatalog`'s own `useSearchParams()`). Route is now fully static. |
| `src/app/commander/page.tsx` | Removed the `async`/`searchParams` server-side read; wrapped `OrderStepper` in `<Suspense>`. Route is now fully static. |
| `src/components/OrderStepper.tsx` | Now reads the `?creation=` query param itself via `useSearchParams()` (same pattern already used by `CreationsCatalog`), falling back to the optional prop for backward compatibility. |
| `src/app/icon.png`, `public/favicon.ico` | Added (generated from the logo). Pre-existing 404 on `/favicon.ico` found during the "broken media requests" verification pass; fixed as it's a direct, low-risk stability/console-noise item, not a redesign. |

No business logic, copy, colors, routes, or components were removed or rebuilt. The multi-step order form, product data, and all page content are unchanged.

---

## 3. Image and video strategy

- **Root cause addressed at the framework level**: `images.unoptimized: true` means Next.js never attempts server-side/edge image resizing again, for any image, on any route — regardless of what the Cloudflare deployment adapter does or doesn't support. This removes the single biggest reliability risk (sharp-on-Workers) entirely and deterministically, with no new dependency.
- **Because runtime resizing is now off, every image must already be reasonably sized.** All images actually referenced by the site are pre-compressed WebP served as static files:

  | Asset | Before | After |
  |---|---|---|
  | `cake-02.webp` (lilas product) | 3024×3024 JPG, 563 KB | 2200×2200 WebP, 166 KB |
  | `cake-03.webp` | 3024×4032 JPG, 688 KB | 1650×2200 WebP, 119 KB |
  | `cake-05.webp` | 3024×4015 JPG, 1388 KB | 1657×2200 WebP, 160 KB |
  | `cake-06.webp` | 3072×4096 JPG, 536 KB | 1650×2200 WebP, 93 KB |
  | `weeknd-xo-0{1,2,3}.webp` | JPG, 97/89/172 KB | WebP, 76/108/65 KB |
  | Hero photos (×4) | JPG, 92–173 KB | WebP, 58–122 KB |
  | Site logo | PNG, 1254×1254, **1819 KB**, on every page | WebP, 256×256, **13.4 KB**, on every page |

- **Aspect ratios preserved**: every `<Image>` still declares accurate `width`/`height` (or uses `fill` + `aspectRatio` for the hero), verified against the actual file dimensions in the rendered HTML.
- **Hero loading**: first hero photo uses `priority`; the other three use `loading="eager"` (needed for a smooth 3 s crossfade carousel with no popping) — this was already the existing, intentional design and was left untouched.
- **Below-the-fold media stays lazy**: product gallery thumbnails (`loading="lazy"`), footer logo (`loading="lazy"`), and the atelier video (`preload="metadata"`, playback only starts once an `IntersectionObserver` confirms the section is in view) were already implemented this way and were not changed.
- **Video**: `public/videos/handmade.mp4` is unchanged — still portrait 720×1280 (9:16), H.264/AAC, ~15.6 MB, `object-fit: contain`, muted/looping autoplay gated behind visibility + `prefers-reduced-motion`. It was not a cause of the 1102 errors (it is a static file, never touched by the image optimizer) and per the brief must remain vertical for the future redesign, so it was left as-is.
- Orphaned, unused source photos (`cake-01.jpg`, `cake-04.jpg`, `cake-07/08/09.jpg` — explicitly excluded from the catalogue per an existing code comment) were left untouched; they are never requested by the app and carry zero runtime risk, only repo weight. Optional cleanup for later.

---

## 4. Commands executed (in order)

```powershell
git status                                  # inspected pre-existing uncommitted work
git add -A && git commit -F ...             # checkpoint commit
git tag -a checkpoint-before-client-premium-redesign

npm run lint                                # baseline — passed, 0 errors (before fixes)
npx tsc --noEmit                            # baseline — passed, 0 errors (before fixes)
npm run build                               # baseline — passed; showed /commander and /creations as "ƒ Dynamic"

# ... fixes applied (see §2) ...

npm run lint                                # passed, 0 errors (after fixes)
npx tsc --noEmit                            # passed, 0 errors (after fixes)
npm run build                               # passed; every route now "○ Static" or "● SSG", zero dynamic routes

npm run start (PORT=3100)                   # production server, local verification
# HTTP check of all 18 routes + query-param variants           → all 200
# Crawled all rendered HTML, extracted every media src           → all 14 unique assets 200, none through /_next/image
# Headless Chrome (raw CDP, no new dependency) across every route → 0 console errors, 0 failed network requests
```

## 5. Exact test results

**Before fixes** — `next build` route table:

```
├ ○ /
├ ƒ /commander            <- dynamic (unnecessary)
├ ƒ /creations            <- dynamic (unnecessary)
├ ● /creations/[slug]     <- already static
... (rest static)
```

**After fixes** — `next build` route table:

```
├ ○ /
├ ○ /commander            <- now static
├ ○ /creations            <- now static
├ ● /creations/[slug]     <- static (unchanged)
├ ○ /icon.png
... (every remaining route is ○ or ●, zero ƒ)
```

**Lint**: 0 errors/warnings, before and after.
**Type-check** (`tsc --noEmit`): 0 errors, before and after.
**Local production server** (`next start`, port 3100):

- All 18 routes incl. `?category=`/`?creation=` query variants → HTTP 200.
- Direct navigation to `/creations/lilas-fleurs-fraiches` and to `/commander` (previously crashing routes) → HTTP 200, verified after a full clean rebuild (simulates "direct navigation + hard refresh").
- `/nonexistent-route` → HTTP 404 via the custom not-found page (confirms routing/error handling intact).
- Every media asset referenced across every page's rendered HTML (14 unique files: 4 hero photos, 4 cake photos, 3 product photos, logo, video, icon) → HTTP 200, served directly as static files (zero requests to `/_next/image`).
- `/favicon.ico` → HTTP 200 (was 404 before; fixed, see §2).
- Headless Chrome pass (DevTools Protocol, no added dependency) across all 14 content routes → **0 console errors, 0 failed network requests** on every route.

---

## 6. Remaining deployment risks (must be verified against the actual Cloudflare project, not just this repo)

1. **The Cloudflare Workers deployment configuration is not part of this repository.** There is no `wrangler.toml`, no `@cloudflare/next-on-pages`, no `@opennextjs/cloudflare`, and no other adapter dependency anywhere in `package.json` or `package-lock.json`. This means the live site at `amour-du-cake.oussamatalhi826.workers.dev` is built and deployed through a mechanism external to this codebase (most likely a Cloudflare-dashboard-managed build using an automatic Next.js framework preset). **This cannot be inspected, changed, or fully verified from this repository.** Whoever manages the Cloudflare project/account should confirm exactly which build system/adapter is in use and that it matches what's described here.
2. Given every route is now static or SSG with no API routes, no middleware/proxy, and no Server Actions, this project is in fact a candidate for a **fully static** deployment (Next's `output: "export"`), which would remove *all* per-request server compute on Cloudflare and be the most robust possible fix. This was **not** applied in this phase because (a) it's a deployment-model decision that should be made with visibility into the actual Cloudflare build pipeline (§6.1), and (b) it goes beyond "fix only stability problems" into changing the deployment architecture. Strongly recommended as the first Phase-2-adjacent infrastructure decision.
3. Without server-side responsive resizing (`images.unoptimized: true`), every visitor downloads the same image file regardless of screen size (e.g., the 166 KB lilas photo is sent to phones and desktops alike). This is a deliberate, low-risk trade-off for this phase — it trades a small amount of mobile bandwidth for zero server-side compute and zero crash risk. If/when Cloudflare Image Resizing (a paid, opt-in zone feature, `/cdn-cgi/image/...`) is confirmed available on the account, a custom loader could reintroduce responsive sizing without reviving the sharp/Workers problem — this is a Phase 2 candidate, not urgent.
4. The video (`handmade.mp4`, 15.6 MB) is unchanged. It never caused a resource-limit error (static file, not processed by Next), but it is a meaningful download once playback starts. No action taken per the explicit instruction to preserve it as-is (vertical 9:16) for the redesign phase; worth a compression pass in Phase 2 if bandwidth becomes a concern.
5. Two unrelated orphaned large source photos remain in `public/images/cakes/` (`cake-01.jpg` 719 KB, `cake-04.jpg` 508 KB, plus `cake-07/08/09.jpg`) that are excluded from the catalogue and never requested by the app. Zero runtime risk; optional cleanup later.
6. This audit could not exercise the actual Cloudflare edge cache, concurrency, or CPU-time ceiling — only the Next.js application layer, locally, in isolation. The `images.unoptimized` and static-rendering fixes remove the specific mechanisms identified as the likely cause, but final confirmation requires a real deployment to a Cloudflare preview environment before the client demo.

---

## 7. Is it safe to push?

**Local verification succeeded on every axis requested**: lint, type-check, production build, direct navigation to every route (including the two that previously crashed), hard-refresh simulation, media-asset resolution, and a real headless-browser console/network check — all clean.

**Recommendation: safe to push to a preview/staging Cloudflare deployment for verification, but do not treat this as a guarantee until it has been confirmed against the live Cloudflare project** — because the deployment adapter itself (§6.1) lives outside this repository and could not be inspected or tested here. The fixes applied remove every mechanism in the application code that could plausibly cause a resource-limit crash (oversized images run through a native-only image library, and unnecessary per-request dynamic rendering on two specific routes that match the two routes the client reported as broken). Nothing in this phase touched business logic, content, copy, colors, or existing routes.

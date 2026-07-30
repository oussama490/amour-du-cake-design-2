# Premium redesign plan — Amour du Cake

**Created:** Phase 2 (July 2026)  
**Production baseline:** commit `e60e351` (Phase 1 stability)  
**Phase 2 commit:** `34a26a8`  
**Design-2 mirror:** https://github.com/oussama490/amour-du-cake-design-2

---

## 1. Goals

- Customer-facing English (Canadian).
- Warm white + dusty rose + light warm brown (`docs/DESIGN-SYSTEM.md`).
- Preserve static routes, `images.unoptimized: true`, no `/_next/image`.
- Refined, warm, feminine, artisanal Montreal cake atelier.

---

## 2. Phase map

| Phase | Scope | Status |
|---|---|---|
| **1** | Cloudflare stability | **Done** (`e60e351`) |
| **2** | English + design tokens | **Done** (`34a26a8`) |
| **3** | Header + footer | **Done** (`7f4b884`) |
| **4** | Homepage composition + atelier video section | **Done** (`6504eb6`) |
| **5** | Catalogue / cards / gallery | **Implemented, awaiting review** (`phase-5-premium-catalogue`, uncommitted) |
| **6** | Order journey UX | Not started |

---

## 3. Known issues to fix in later phases (do not fix in Phase 3)

1. **Mobile sticky “Order my cake” bar** — removed from homepage in Phase 4 (duplicated header Order CTA). Component file retained unused; do not reintroduce without a demonstrated need.
2. **“Photos coming soon” cards** — must not remain in the final customer-facing catalogue (Phase 5).
3. **Order-form / page `ContentToConfirm` placeholders** — replace before launch; never ship customer-facing “Information to confirm with the client…” (Phase 6).
4. **Native file-upload control appearing in French** — browser locale UI on the inspiration-image input; customize in order-flow phase if needed.
5. **Atelier video** — Phase 4 delivers portrait 9:16 via `handmade-web.mp4`; original `handmade.mp4` kept.

---

## 4. Phase 4 — atelier video (implemented)

- Preserve natural **9:16** portrait ratio; never crop to landscape or square; never stretch.
- Dedicated homepage section **“Inside the Atelier”** (not in the Hero).
- **Desktop:** restrained portrait beside editorial copy.
- **Mobile:** viewport-safe portrait; click-to-load until near view.
- Web copy: `public/videos/handmade-web.mp4` (H.264 Main 540×960, muted, ~7.4 MB) from original `handmade.mp4` (~15.6 MB High + HE-AAC). Poster: `public/images/atelier/atelier-poster.webp`.
- Use `playsInline`.
- Muted autoplay only if performance and accessibility checks justify it; always provide **visible playback control**.
- Respect `prefers-reduced-motion`.
- Verify separately on real desktop and mobile viewports.

---

## 5. Non-negotiable preservation

- All routes and French path segments; product data; order draft key `amour-du-cake:order-draft:v3`.
- Media paths; WebP; `images.unoptimized: true`.
- No payments, invented claims, or fake testimonials.

---

## 6. Verified contact (Phase 3 footer)

- Instagram: `https://www.instagram.com/amour.du.cake/`
- Email / phone / address / hours / delivery zone: still unconfirmed — omit from UI until provided.

---

## 7. Next step

**Visual review of Phase 5 catalogue / product pages**, then commit if approved. Do not start Phase 6 (order form) until then.

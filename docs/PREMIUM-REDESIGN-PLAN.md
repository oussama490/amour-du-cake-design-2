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
| **3** | Header + footer | **In progress** (branch `phase-3-premium-header-footer`) |
| **4** | Homepage composition + atelier video section | Not started |
| **5** | Catalogue / cards / gallery | Not started |
| **6** | Order journey UX | Not started |

---

## 3. Known issues to fix in later phases (do not fix in Phase 3)

1. **Mobile sticky “Order my cake” bar** — covers content and duplicates the header Order CTA. Reconsider in homepage / global CTA work.
2. **“Photos coming soon” cards** — must not remain in the final customer-facing catalogue.
3. **Order-form / page `ContentToConfirm` placeholders** — replace before launch; never ship customer-facing “Information to confirm with the client…”.
4. **Atelier video presentation** — source is vertical Shorts/Reels (`720×1280`, `9:16`); current cropped horizontal/square treatment is incorrect.

---

## 4. Phase 4 — binding atelier video requirements (document only)

Do not implement until Phase 4 is explicitly approved.

- Preserve natural **9:16** portrait ratio; never crop to landscape or square; never stretch.
- Place in a dedicated homepage section titled **“Inside the Atelier”** (not inside the Hero).
- **Desktop:** restrained portrait video beside editorial content — not a giant full-width video.
- **Mobile:** viewport-safe portrait presentation.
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

## 7. Next step after Phase 3 approval

**Phase 4 — Homepage composition** including the dedicated atelier video section per §4.

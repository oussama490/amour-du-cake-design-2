# Premium redesign plan — Amour du Cake

**Created:** Phase 2 (July 2026)  
**Production baseline:** commit `e60e351` (Phase 1 stability)

This plan sequences the premium redesign without destabilizing routes, media or order logic.

---

## 1. Goals

- Entire customer-facing site in English (Canadian).
- Visual identity: warm white + dusty rose + light warm brown (see `docs/DESIGN-SYSTEM.md`).
- Remove burgundy direction.
- Preserve stability: static routes, `images.unoptimized: true`, no `/_next/image` reintroduction.
- Feel refined, warm, feminine, artisanal, contemporary — Montreal custom-cake atelier.

---

## 2. Phase map

| Phase | Scope | Status |
|---|---|---|
| **1** | Cloudflare stability, static media, no 1102 | **Done** (`e60e351`) |
| **2** | English localization + global design foundation (tokens, type, forms, docs) | **Done** (branch `phase-2-english-design-foundation`, uncommitted until requested) |
| **3** | Header + footer redesign | Not started |
| **4** | Homepage composition redesign | Not started |
| **5** | Catalogue / product cards / gallery redesign | Not started |
| **6** | Order journey / form UX redesign | Not started |
| Later | Real request backend, remaining category photos, real reviews | Blocked on client |

Phase 2 explicitly does **not** redesign homepage layout, product cards, product gallery, order journey structure, header or footer chrome beyond token/colour/copy application.

---

## 3. Phase 2 deliverables

1. Full customer-facing English copy (brand name unchanged).
2. Semantic colour tokens implementing the approved working palette.
3. Typography retained as Fraunces + Karla with documented scales.
4. Global foundation: spacing, containers, focus, buttons, forms, motion, reduced-motion.
5. `docs/DESIGN-SYSTEM.md` and this plan file.
6. Accessibility contrast verification for the new palette.
7. Lint / type-check / production build / route verification.

---

## 4. Non-negotiable preservation

- All 18 routes and French path segments.
- Product data, slugs, business rules.
- Form draft key `amour-du-cake:order-draft:v3` and validation behaviour.
- Media paths; WebP static strategy; `images.unoptimized: true`.
- Vertical atelier video 720×1280.
- No payments, no invented claims, no fake testimonials.

---

## 5. Colour note

The working palette in `DESIGN-SYSTEM.md` is a **professional proposal pending final client approval**. Primary pink is isolated in `--color-pink*` tokens so it can be swapped without editing components.

---

## 6. Next recommended step after Phase 2

**Phase 3 — Header and footer:** apply the foundation intentionally to navigation hierarchy, mobile menu, footer columns and deep-surface treatment — still without rewriting homepage sections.

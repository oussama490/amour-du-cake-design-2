# Design system — Amour du Cake

**Status:** Phase 2 working system (July 2026)  
**Supersedes:** burgundy / cream editorial palette used in Phase 1 and earlier.

This document is the source of truth for global visual tokens. Prefer semantic CSS variables from `src/app/globals.css` — do not scatter raw HEX in components.

---

## 1. Brand intent

Personalized cake atelier in Montreal. The experience should feel refined, warm, feminine, artisanal, premium and contemporary — never childish, overly pink, generic or visually heavy.

Warm white dominates. Dusty rose is the brand accent (not every section background). Light warm brown is a restrained support. Dark warm brown carries readable text.

---

## 2. Colour tokens

### Approved working palette (pending final client sign-off)

| Role | Token | HEX | Notes |
|---|---|---|---|
| Page background | `--color-surface-base` | `#FFFBF8` | Dominant warm white |
| Elevated surface | `--color-surface-brand` | `#FFFFFF` | Cards / alternate sections |
| Soft pink surface | `--color-surface-mat` / `--color-pink-soft` | `#F8E8ED` | Sparse use only |
| Photo frame interior | `--color-surface-frame` | `#F5EFE9` | Warm neutral behind photos |
| Deep band (footer) | `--color-surface-deep` | `#49352D` | Same family as text brown |
| Primary text | `--color-ink-strong` | `#49352D` | Body / headings |
| Secondary text | `--color-ink-muted` | `#78635A` | Supporting copy |
| Interactive rose (text) | `--color-ink-brand` | `#9B556B` | Derived from `#D98FA3` for AA on white |
| Inverse text | `--color-ink-inverse` | `#FFFBF8` | On deep brown |
| Inverse muted | `--color-ink-inverse-muted` | `#E8D9D0` | On deep brown |
| Primary dusty rose | `--color-pink` | `#D98FA3` | Brand accent fill |
| Pink hover | `--color-pink-hover` | `#C97890` | |
| Pink active | `--color-pink-active` | `#986472` | Derived; white text AA |
| Soft pink | `--color-pink-soft` / `--color-accent-blush` | `#F8E8ED` | |
| Supporting light brown | `--color-brown-support` / `--color-line-strong` | `#C7A68B` | Borders / accents — never long body copy |
| Soft border | `--color-brown-border` / `--color-line-hairline` | `#E8D9D0` | |
| Focus ring | `--color-focus-ring` | `#9B556B` | |
| Disabled | `--color-disabled` | `#E8D9D0` | |
| Error (functional) | `--color-accent-cherry` | `#B4233F` | Not brand pink |

### Superseded (do not reuse)

| Old role | Old value | Status |
|---|---|---|
| Deep burgundy surface | `#45192B` | Removed |
| Burgundy brand ink | `#7A2F4A` | Removed |
| Cream page | `#FCF7F0` / `#FDEFDF` | Replaced by warm white / white |

### Contrast decisions (WCAG AA)

| Pair | Ratio | Result |
|---|---|---|
| `#49352D` on `#FFFBF8` | ~11.2:1 | Pass (body) |
| `#78635A` on `#FFFBF8` | ~5.5:1 | Pass (secondary) |
| `#9B556B` on `#FFFBF8` | ~5.2:1 | Pass (links / UI text) |
| `#D98FA3` on `#FFFBF8` | ~2.4:1 | Fail — not for small text |
| White on `#D98FA3` | ~2.5:1 | Fail — primary buttons use dark brown text on pink |
| `#49352D` on `#D98FA3` | ~4.6:1 | Pass (solid button label) |
| White on `#9B556B` | ~5.4:1 | Pass (filter chips / selected calendar) |
| White on `#986472` | ~4.8:1 | Pass (active pink if white label needed) |
| `#C7A68B` on `#FFFBF8` | ~2.2:1 | Fail for body — accents only |

Primary CTAs (`Button` solid, header Order, sticky bar, product card Customize) use `bg-pink` + `text-ink-strong`.

---

## 3. Typography

| Role | Family | Loading |
|---|---|---|
| Display / editorial | Fraunces (`--font-display`) | `next/font/google` |
| Body / UI | Karla (`--font-text`) | `next/font/google` |

- Maximum two families.
- Body: 16px mobile / 18px desktop (`body` in `globals.css`).
- Fluid headings via `clamp()` in page components.
- Uppercase `text-xs` labels only — never primary meaning at 13px.
- Reading measure: prefer `max-w-[…]` / `--container-reading` (65ch).  
  **Pitfall:** Tailwind `max-w-2xl` resolves to `--spacing-2xl` (96px) in this project — always use arbitrary values.

---

## 4. Spacing, radius, shadow, containers

| Token scale | Values |
|---|---|
| Spacing | 4 / 8 / 16 / 24 / 40 / 64 / 96 / 144 px |
| Radius | frame 4px, field 2px |
| Shadow | hairline only (`0 0 0 1px` border-as-shadow) |
| Containers | editorial 1180px, wide 1360px |
| Mobile gutters | `px-sm` (16px) |
| Touch targets | min 44×44px (`min-h-11`+) |

No heavy multi-layer shadows, no glassmorphism, no large coloured frames.

---

## 5. Breakpoints (mobile-first)

Tested targets: 360, 390, 768, 1024, 1440, 1920.

| Viewport | Behaviour |
|---|---|
| &lt;768 | Single column, 16px gutters, sticky order bar on home |
| ≥768 | Desktop body type 18px; two-column heroes where already present |
| ≥1024 | Full nav; sticky product info column where already present |
| ≥1440 / 1920 | Content capped by `max-w-wide` / editorial — never edge-to-edge text |

---

## 6. Components (global primitives)

- **Buttons:** `Button.tsx` — solid / outline / inverse / outline-inverse / ghost.
- **Forms:** shared classes in `formStyles.ts` — labels uppercase xs, min-h-12 fields, pink focus border via `ink-brand`.
- **Focus-visible:** 2px `focus-ring` outline, offset 3px.
- **Images:** preserve aspect ratios; `images.unoptimized: true` (Phase 1) — serve precompressed WebP.
- **Video:** portrait 720×1280 (`aspect-ratio: 720/1280`), `object-fit: contain`, max-width 420px — do not crop or redesign in Phase 2.
- **Motion:** durations 160 / 280 / 520 / 560ms; `prefers-reduced-motion` zeros animations.

---

## 7. Document language

- `html lang="en"`
- Open Graph `en_CA`
- Canadian English spelling in UI (e.g. colour, authorisation, centre when used)

Route paths remain French for link stability (`/commander`, `/creations`, etc.).

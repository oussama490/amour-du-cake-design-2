# Contexte projet — Amour du Cake

> Fichier de mémoire du projet. À lire au début de chaque nouvelle tâche.

**Dernière mise à jour :** 27 juillet 2026 — Phase 2 terminée sur branche `phase-2-english-design-foundation` : anglais canadien + palette sémantique blanc / rose poussiéreux / brun chaud (bordeaux retiré). Docs : `DESIGN-SYSTEM.md`, `PREMIUM-REDESIGN-PLAN.md`. Pas de commit/push Phase 2 tant que non demandé. Prochaine : Phase 3 header/footer.

---

## 1. Informations confirmées

- **Marque :** Amour du Cake, Montréal. Langue UI : anglais canadien (`lang="en"`, `en_CA`).
- **Palette de travail (Phase 2) :** fond `#FFFBF8`, surface `#FFFFFF`, rose `#D98FA3` (+ hover `#C97890`, soft `#F8E8ED`), brun support `#C7A68B`, texte `#49352D` / `#78635A`. Bordeaux `#45192B` / `#7A2F4A` **supersédé**. Tokens dans `globals.css` — jamais de HEX brut dans les composants. CTAs solides : `bg-pink` + `text-ink-strong` (blanc sur `#D98FA3` échoue AA).
- **Hero :** 4 photos WebP, autoplay 3000 ms, crossfade 500 ms, `object-fit: contain`.
- **Vidéo :** portrait 720×1280, `public/videos/handmade.mp4`, inchangée structurellement en Phase 2.
- **Catalogue / prix :** « Price on request » si non confirmé.
- **Tunnel commande :** brouillon `amour-du-cake:order-draft:v3`. Consentement : « You must accept this authorisation before continuing. ». Écran final : « Your request has been sent. Amour du Cake will review the availability, details and price before confirming your order. » (pas de backend réel).
- **Avis :** section masquée tant qu'aucun avis réel.

## 1bis. Fiabilité (Phase 1 — `e60e351`, déployé)

- `images.unoptimized: true` — ne pas réintroduire `/_next/image` / sharp sur Workers.
- Routes toutes statiques ou SSG. Détails : `docs/CLIENT-DEMO-STABILITY.md`.
- Production vérifiée sans Error 1102.

## 2. Décisions / pièges techniques

- **Tailwind v4 :** `--spacing-2xl: 96px` écrase `max-w-2xl` → toujours `max-w-[…]` arbitraire.
- Chemins FR conservés (`/commander`, `/creations`, slugs) pour ne pas casser les liens.
- Rose `#D98FA3` interdit en petit texte ; liens interactifs = `--color-ink-brand` `#9B556B` (dérivé AA).

## 3. Routes

`/`, `/creations?category=`, `/creations/[slug]`, `/sur-mesure`, `/commander`, `/a-propos`, `/faq`, `/contact`, `/confidentialite`, `/conditions`, `/echantillon`.

## 4. Fichiers clés

- `src/app/globals.css`, `docs/DESIGN-SYSTEM.md`, `docs/PREMIUM-REDESIGN-PLAN.md`
- `src/data/*`, `OrderStepper.tsx`, `Button.tsx`, `layout.tsx`
- `next.config.ts` (`images.unoptimized`)

## 5. À fournir (cliente)

Coordonnées, Instagram, zone, saveurs/formats, délais, allergènes, photos catégories vides, avis réels, domaine, backend demandes. Validation finale de la palette rose (proposition pro en attendant).

## 6. Prochaine tâche

**Phase 3 :** redesign header + footer sur la fondation Phase 2 — sans refaire homepage / catalogue / tunnel.

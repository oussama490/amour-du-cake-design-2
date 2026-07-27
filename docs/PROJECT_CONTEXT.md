# Contexte projet — Amour du Cake

> Fichier de mémoire du projet. À lire au début de chaque nouvelle tâche.

**Dernière mise à jour :** 27 juillet 2026 — Phase 3 header/footer sur `phase-3-premium-header-footer` (non commitée). Diagnostic 404 : cache Turbopack corrompu + plusieurs `next dev` concurrents (pas un bug de routes). Correctif : tuer les process, supprimer `.next`, un seul serveur sur `:3000`. Phase 2 : `34a26a8`.

---

## 1. Informations confirmées

- **Marque :** Amour du Cake, Montréal. Langue UI : anglais canadien.
- **Palette Phase 2 :** tokens sémantiques dans `globals.css` (rose `#D98FA3`, fond `#FFFBF8`, etc.).
- **Nav mapping (inchangé) :** Home `/`, Creations `/creations`, Custom `/sur-mesure`, About `/a-propos`, FAQ `/faq`, Contact `/contact`, Order `/commander`.
- **Header/footer Phase 3 :** sticky opaque, menu mobile accessible, footer Explore/Categories/Request.
- **Piège local :** ne jamais laisser plusieurs `next dev` ; si routes 404 alors que `page.tsx` existe → supprimer `.next` et relancer un seul serveur.

## 1bis. Fiabilité

- `images.unoptimized: true` — ne pas réintroduire `/_next/image`.
- Phase 1 : `e60e351`.

## 2. Routes

`/`, `/creations`, `/creations/[slug]`, `/sur-mesure`, `/commander`, `/a-propos`, `/faq`, `/contact`, `/confidentialite`, `/conditions`, `/echantillon`.

## 3. Fichiers clés Phase 3

`SiteHeader.tsx`, `MobileMenu.tsx`, `NavLink.tsx`, `SiteFooter.tsx`

## 4. Prochaine tâche

Commit Phase 3 si demandé, puis Phase 4 homepage (vidéo atelier portrait dédiée, hors hero).

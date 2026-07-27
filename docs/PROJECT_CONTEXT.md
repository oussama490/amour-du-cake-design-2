# Contexte projet — Amour du Cake

> Fichier de mémoire du projet. À lire au début de chaque nouvelle tâche.

**Dernière mise à jour :** 27 juillet 2026 — hero split éditorial (4 photos dédiées), page produit sans scroll interne, vidéo horizontale contain.

---

## 1. Informations confirmées

- **Marque :** Amour du Cake, Montréal. Langue : français.
- **Hero :** 4 photos dédiées dans `public/images/hero/` (sac, Mom, Lamborghini, Baby Boy) — JPG + WebP + AVIF. Composition split texte/photo, `object-fit: contain`, autoplay 4000 ms. Aucun fond bordeaux latéral.
- **Catalogue :** `products.ts` + `categories.ts`. Prix : « Prix sur demande » si non confirmé.
- **Vidéo :** source horizontale ~1902×946 → `public/videos/handmade.mp4` (~2,1 Mo) + `handmade.webm` (~1,2 Mo). Original téléphone archivé `handmade-original.mp4`. Source horizontale `handmade-horizontal-source.mp4`. Ratio CSS `1910/938`, `object-fit: contain`.
- **Avis :** section masquée tant qu’aucun avis réel publié.

## 2. Décisions

- Hero : texte crème séparé (jamais overlay). Photo contain + fond flou de la même image.
- Page produit : grille `0.95fr / 1.05fr`, max 1280px, gap ≤64px. **Pas** de `overflow-y` sur la colonne info.
- Créations récentes : exclure Mom / Baby Boy déjà au hero.
- Tunnel commande : 6 étapes, brouillon `v3`.

## 3. Routes

`/`, `/creations?category=`, `/creations/[slug]`, `/sur-mesure`, `/commander`, `/a-propos`, `/faq`, `/contact`, légales, `/echantillon`.

## 4. À fournir

Coordonnées, Instagram, zone, saveurs/formats, délais, allergènes, photos catégories vides, avis réels, domaine.

## 5. Prochaine tâche

Photos des catégories encore vides ; peupler les avis réels.

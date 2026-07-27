# Contexte projet — Amour du Cake

> Fichier de mémoire du projet. À lire au début de chaque nouvelle tâche.

**Dernière mise à jour :** 27 juillet 2026 — hero accéléré (3 s / crossfade 500 ms), vidéo portrait corrigée, lightbox produit avec zoom réel, barre sticky réduite, validation du consentement blindée.

---

## 1. Informations confirmées

- **Marque :** Amour du Cake, Montréal. Langue : français.
- **Hero :** 4 photos dans `public/images/hero/` (JPG, Next/Image sert WebP/AVIF automatiquement). Autoplay **3000 ms**, crossfade **500 ms** (`src/data/hero.ts` : `AUTOPLAY_DELAY`, `TRANSITION_DURATION`). Composition split texte/photo fixe (texte statique, pas de rotation de texte). `object-fit: contain`, aucun fond bordeaux. Pause survol/focus/onglet masqué, un seul timer, respecte `prefers-reduced-motion`. Flèches `44×44px` avec `aria-label`, navigation circulaire, swipe mobile, compteur `1 / 4`.
- **Vidéo :** `handmade.mp4` est **portrait 720×1280** (pas horizontal). Chemin public unique : `public/videos/handmade.mp4` (~15,6 Mo, H.264/AAC valide). Le doublon à la racine du projet a été supprimé après vérification. `HandmadeVideo.tsx` utilise `aspect-ratio: 720/1280`, `object-fit: contain`, `muted playsInline loop autoPlay`, bouton lecture/pause accessible, conteneur limité à `max-w-[420px]` pour éviter l'étirement.
- **Catalogue :** `products.ts` + `categories.ts`. Prix : « Prix sur demande » si non confirmé.
- **Galerie produit (`ProductGallery.tsx`) :** autoplay 4000 ms (si >1 image), transition 350 ms, miniatures cliquables, swipe, clavier, pause au survol/interaction. Lightbox plein écran (`role="dialog"`, `aria-modal`, `aria-label="Galerie agrandie du produit"`) avec zoom réel (pointer events, pinch, double-tap), pan, navigation prev/next, fermeture Escape/fond/bouton, focus restauré, scroll bloqué. Bouton loupe avec `aria-label="Agrandir la photo"` exact.
- **Barre sticky (`StickyOrderBar.tsx`) :** hauteur réduite (~64px desktop / ~72px mobile), `env(safe-area-inset-bottom)` respecté.
- **Tunnel commande (`OrderStepper.tsx`) :** 6 étapes, brouillon `localStorage` clé `amour-du-cake:order-draft:v3`. Consentement obligatoire validé dans `handleSubmit` (pas seulement CSS) : message exact « Vous devez accepter cette autorisation avant de continuer. », scroll + focus + `aria-invalid` + `aria-describedby`, anti double-clic (`submitting`), le bouton **Précédent** conserve les données. Écran final actuel : « Demande préparée / Votre demande n'a pas encore été transmise » (aucun backend de commande connecté — comportement volontaire, pas un bug).
- **Avis :** section masquée tant qu'aucun avis réel publié.

## 2. Décisions / pièges techniques

- Hero : texte crème séparé (jamais overlay sur le gâteau). Mobile = photo au-dessus, texte en dessous.
- Page produit (`creations/[slug]/page.tsx`) : grille `1fr / 1fr`, max 1240px, gap `clamp(24px,3vw,44px)`. **Pas** de `overflow-y` sur la colonne info.
- **Piège Tailwind v4 :** le thème custom (`globals.css`) définit `--spacing-2xl: 96px` (échelle d'espacement xs→3xl). Cela **écrase silencieusement** les utilitaires `max-w-2xl` (et potentiellement `max-w-xs/sm/md/lg/xl/3xl`) qui résolvent normalement à 672px — ils tombent à 96px à la place. Ne jamais utiliser ces classes `max-w-{taille nommée}` sur ce projet : toujours une valeur arbitraire (`max-w-[640px]`) pour les tailles de conteneurs. Ce bug causait une lightbox produit minuscule (96×120px) — corrigé dans `ProductGallery.tsx`.
- Créations récentes : exclure Mom / Baby Boy déjà au hero.

## 3. Routes

`/`, `/creations?category=`, `/creations/[slug]`, `/sur-mesure`, `/commander`, `/a-propos`, `/faq`, `/contact`, légales, `/echantillon`.

## 4. Fichiers clés

- `src/components/HeroSlider.tsx`, `src/data/hero.ts`
- `src/components/HandmadeVideo.tsx`
- `src/components/ProductGallery.tsx` (lightbox/zoom inclus)
- `src/components/StickyOrderBar.tsx`
- `src/components/OrderStepper.tsx`
- `src/app/creations/[slug]/page.tsx`
- `public/videos/handmade.mp4`

## 5. À fournir (côté cliente)

Coordonnées, Instagram, zone, saveurs/formats, délais, allergènes, photos catégories vides, avis réels, domaine, et éventuellement un backend/API pour la soumission réelle des demandes de commande (actuellement simulée côté client).

## 6. Prochaine tâche recommandée

Brancher un vrai système de réception des demandes (email/API) pour remplacer l'écran « Demande préparée » simulé. Ensuite : photos des catégories encore vides, avis réels.

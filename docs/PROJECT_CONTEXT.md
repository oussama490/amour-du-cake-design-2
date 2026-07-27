# Contexte projet — Amour du Cake

> Fichier de mémoire du projet. À lire au début de chaque nouvelle tâche.

**Dernière mise à jour :** 27 juillet 2026 — Phase 1 (fiabilité) terminée : cause exacte des erreurs Cloudflare 1102 identifiée et corrigée (voir `docs/CLIENT-DEMO-STABILITY.md`). Optimisation image runtime désactivée (`images.unoptimized`), toutes les routes sont maintenant statiques (`/commander` et `/creations` ne sont plus rendues dynamiquement), images lourdes finalisées en WebP, logo compressé (1.8 Mo → 13 Ko). **Phase 2 (traduction anglaise + redesign premium burgundy→blanc/rose/brun clair) pas commencée — en attente du feu vert client et de la référence rose exacte.**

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

## 1bis. Fiabilité / déploiement (Phase 1, terminée le 27 juillet 2026)

- **Cause exacte des erreurs Cloudflare 1102 (« Worker exceeded resource limits ») :** `sharp` (requis par l'optimiseur d'image intégré de Next.js, `optionalDependency` de `next` lui-même) est un binaire natif qui **ne peut pas s'exécuter sur le runtime V8 isolate de Cloudflare Workers**. Combiné à des photos sources énormes (jusqu'à 12,6 MP, 1,35 Mo) et à un logo de 1,82 Mo chargé en `priority` sur **chaque page**, le redimensionnement à la volée dépassait le budget CPU du Worker. `/commander` et `/creations` étaient en plus rendues dynamiquement (`ƒ`) côté serveur à chaque requête pour rien (les composants clients lisaient déjà les mêmes paramètres d'URL eux-mêmes) — ce sont exactement les deux routes signalées en panne par la cliente.
- **Corrections appliquées :** `next.config.ts` → `images.unoptimized: true` (aucune resize serveur, tout est servi tel quel — donc chaque image référencée doit déjà être un WebP compressé, jamais un JPEG source brut). `/commander` et `/creations` ne lisent plus `searchParams` côté serveur (lecture déplacée dans `OrderStepper`/`CreationsCatalog` via `useSearchParams()` déjà utilisé) → **toutes les routes du site sont maintenant statiques ou SSG, plus aucune route dynamique (`ƒ`)**. Logo remplacé par un WebP 256×256 (13 Ko au lieu de 1,82 Mo PNG). Détails complets, métriques avant/après et risques restants : `docs/CLIENT-DEMO-STABILITY.md`.
- **Piège à ne jamais réintroduire :** ne jamais ajouter une image `<Image>` pointant vers un JPEG/PNG source non compressé — l'optimisation runtime est désactivée, donc le fichier est servi exactement tel quel. Toujours passer une image par `sharp` (voir `scripts/optimize-hero-images.mjs`) avant de l'ajouter aux données (`hero.ts`, `products.ts`, `categories.ts`).
- **Piège à ne jamais réintroduire :** ne pas ajouter de lecture serveur de `searchParams`/`cookies`/`headers` sans raison dans une page qui pourrait rester statique — cela force le rendu dynamique (`ƒ`) sur Cloudflare, un chemin non vérifiable localement (aucun `wrangler.toml` ni adaptateur Cloudflare dans ce dépôt : le déploiement Workers est géré entièrement en dehors du code).
- **Risque restant non vérifiable depuis ce dépôt :** la configuration réelle du déploiement Cloudflare Workers (adaptateur, build) n'existe pas dans ce dépôt. Toujours confirmer sur un déploiement de prévisualisation réel avant une démo client importante.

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
- `next.config.ts` (`images.unoptimized`)
- `docs/CLIENT-DEMO-STABILITY.md` (audit Phase 1 complet)

## 5. À fournir (côté cliente)

Coordonnées, Instagram, zone, saveurs/formats, délais, allergènes, photos catégories vides, avis réels, domaine, et éventuellement un backend/API pour la soumission réelle des demandes de commande (actuellement simulée côté client).

**Pour la Phase 2 (redesign premium), en attente de la cliente :**
- La référence rose exacte (palette finale = blanc + rose + brun clair uniquement, la direction bordeaux actuelle sera retirée).
- Confirmation du périmètre de traduction anglaise (tout le site) et si le français doit rester disponible en parallèle ou être remplacé.
- Confirmation que le déploiement Cloudflare Workers actuel (URL `*.workers.dev`, config hors dépôt) reste la cible, ou si un domaine/compte différent est prévu.

## 6. Prochaine tâche recommandée

**Avant la Phase 2 :** confirmer sur un déploiement Cloudflare de prévisualisation réel que les erreurs 1102 ont disparu (voir risques restants dans `docs/CLIENT-DEMO-STABILITY.md` — la config de déploiement Workers n'existe pas dans ce dépôt et n'a pas pu être testée directement).

**Phase 2 (une fois le feu vert et la référence rose reçus) :** traduction anglaise complète, nouvelle palette blanc/rose/brun clair (suppression du bordeaux), vérification intentionnelle mobile + desktop. Puis, comme avant : brancher un vrai système de réception des demandes (email/API) pour remplacer l'écran « Demande préparée » simulé, photos des catégories encore vides, avis réels.

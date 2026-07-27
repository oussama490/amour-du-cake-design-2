export type HeroSlide = {
  id: string;
  /**
   * Chemin vers un fichier WebP déjà compressé dans public/images/hero/.
   * L'optimisation Next/Image est désactivée (images.unoptimized, voir
   * next.config.ts) : le fichier est servi tel quel, donc chaque source doit
   * déjà être un WebP léger (pas un JPEG source non compressé).
   */
  image: string;
  alt: string;
  objectPosition: string;
  mobileObjectPosition: string;
  backgroundColor?: string;
};

/**
 * Photos hero — chacune montre une création entière (object-fit: contain),
 * jamais recadrée. Le texte du hero reste fixe (voir HeroSlider) pendant
 * que les photos défilent, pour un rendu stable et immédiat.
 */
export const heroSlides: HeroSlide[] = [
  {
    id: "fashion",
    image: "/images/hero/hero-fashion-cake.webp",
    alt: "Gâteau rose en forme de sac matelassé avec logo doré et rose en sucre, sur présentoir blanc.",
    objectPosition: "50% 48%",
    mobileObjectPosition: "50% 46%",
    backgroundColor: "#f3ebe3",
  },
  {
    id: "mom",
    image: "/images/hero/hero-mom-cake.webp",
    alt: "Gâteau crème avec inscription Mom en lettres dorées, rose corail et base chocolatée.",
    objectPosition: "50% 42%",
    mobileObjectPosition: "50% 40%",
    backgroundColor: "#f5efe6",
  },
  {
    id: "lamborghini",
    image: "/images/hero/hero-lamborghini-cake.webp",
    alt: "Gâteau noir Lamborghini avec logo doré et voiture jaune miniature sur le dessus.",
    objectPosition: "50% 45%",
    mobileObjectPosition: "50% 44%",
    backgroundColor: "#ebe4dc",
  },
  {
    id: "baby-boy",
    image: "/images/hero/hero-baby-boy-cake.webp",
    alt: "Gâteau bleu pâle Baby Boy avec ourson, ballon chiffre 1, nuages et cubes décoratifs.",
    objectPosition: "50% 40%",
    mobileObjectPosition: "50% 38%",
    backgroundColor: "#edf0ee",
  },
];

/** Changement automatique toutes les 3 s, crossfade 500 ms (450–550 ms visé). */
export const AUTOPLAY_DELAY = 3000;
export const TRANSITION_DURATION = 500;

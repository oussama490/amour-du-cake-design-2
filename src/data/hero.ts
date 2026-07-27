export type HeroSlide = {
  id: string;
  /** Chemin JPEG de secours (Next/Image). */
  image: string;
  /** Sources modernes optionnelles. */
  imageWebp?: string;
  imageAvif?: string;
  alt: string;
  eyebrow: string;
  title: string;
  description: string;
  objectPosition: string;
  mobileObjectPosition: string;
  backgroundColor?: string;
};

/**
 * Quatre slides hero — photos dédiées, jamais dupliquées dans la section suivante.
 * Ordre figé : sac mode → Mom → Lamborghini → Baby Boy.
 */
export const heroSlides: HeroSlide[] = [
  {
    id: "fashion",
    image: "/images/hero/hero-fashion-cake.jpg",
    imageWebp: "/images/hero/hero-fashion-cake.webp",
    imageAvif: "/images/hero/hero-fashion-cake.avif",
    alt: "Gâteau rose en forme de sac matelassé avec logo doré et rose en sucre, sur présentoir blanc.",
    eyebrow: "CRÉATION SUR MESURE",
    title: "Votre idée, transformée en gâteau",
    description:
      "Des créations uniques imaginées pour vos plus beaux moments.",
    objectPosition: "50% 48%",
    mobileObjectPosition: "50% 46%",
    backgroundColor: "#f3ebe3",
  },
  {
    id: "mom",
    image: "/images/hero/hero-mom-cake.jpg",
    imageWebp: "/images/hero/hero-mom-cake.webp",
    imageAvif: "/images/hero/hero-mom-cake.avif",
    alt: "Gâteau crème avec inscription Mom en lettres dorées, rose corail et base chocolatée.",
    eyebrow: "POUR CHAQUE OCCASION",
    title: "Une attention qui se partage",
    description:
      "Un gâteau personnalisé pour célébrer les personnes qui comptent.",
    objectPosition: "50% 42%",
    mobileObjectPosition: "50% 40%",
    backgroundColor: "#f5efe6",
  },
  {
    id: "lamborghini",
    image: "/images/hero/hero-lamborghini-cake.jpg",
    imageWebp: "/images/hero/hero-lamborghini-cake.webp",
    imageAvif: "/images/hero/hero-lamborghini-cake.avif",
    alt: "Gâteau noir Lamborghini avec logo doré et voiture jaune miniature sur le dessus.",
    eyebrow: "DESIGN PERSONNALISÉ",
    title: "Chaque détail raconte votre histoire",
    description:
      "Thème, couleurs et finitions adaptés à votre célébration.",
    objectPosition: "50% 45%",
    mobileObjectPosition: "50% 44%",
    backgroundColor: "#ebe4dc",
  },
  {
    id: "baby-boy",
    image: "/images/hero/hero-baby-boy-cake.jpg",
    imageWebp: "/images/hero/hero-baby-boy-cake.webp",
    imageAvif: "/images/hero/hero-baby-boy-cake.avif",
    alt: "Gâteau bleu pâle Baby Boy avec ourson, ballon chiffre 1, nuages et cubes décoratifs.",
    eyebrow: "MOMENTS PRÉCIEUX",
    title: "Créé spécialement pour votre événement",
    description:
      "Une réalisation artisanale pensée selon votre thème.",
    objectPosition: "50% 40%",
    mobileObjectPosition: "50% 38%",
    backgroundColor: "#edf0ee",
  },
];

export const AUTOPLAY_DELAY = 4000;

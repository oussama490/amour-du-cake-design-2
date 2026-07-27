import {
  categories,
  getCategoryById,
  type Category,
  type CategoryId,
} from "./categories";

export type ImageFit = "contain" | "cover";

export type OccasionTag = "anniversaire" | "bebe" | "mariage" | "occasion";

export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  positionDesktop?: string;
  positionMobile?: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  categoryId: CategoryId;
  images: ProductImage[];
  shortDescription: string;
  description: string;
  visibleDetails: string[];
  occasionTags: OccasionTag[];
  featured?: boolean;
  imageFit: ImageFit;
  imageRatio: string;
  /** Prix numérique uniquement s’il est confirmé — jamais inventé. */
  startingPrice?: number;
};

/**
 * Créations publiées. Photos écartées du site :
 * cake-01 (fédération), cake-04 (personnes), cake-07 (Minecraft),
 * cake-08 (Chanel), cake-09 (Lamborghini).
 */
export const products: Product[] = [
  {
    id: "prod-lilas-fleurs-fraiches",
    slug: "lilas-fleurs-fraiches",
    name: "Lilas et fleurs fraîches",
    categoryId: "cakes",
    shortDescription:
      "Gâteau rectangulaire lilas au pochage sculpté, perles et fleurs fraîches.",
    description:
      "Un gâteau rectangulaire glacé dans un lilas très pâle, entièrement travaillé à la douille : rubans ondulés, coquilles, rosaces et petites perles. Des fleurs fraîches roses et vertes prolongent la composition sur le dessus.",
    visibleDetails: [
      "Pochage sculpté à la douille",
      "Rubans et coquilles en relief",
      "Fleurs fraîches",
      "Perles de sucre",
      "Format rectangulaire",
    ],
    occasionTags: ["occasion", "mariage"],
    featured: true,
    images: [
      {
        src: "/images/cakes/cake-02.webp",
        alt: "Gâteau rectangulaire lilas couvert de pochage sculpté et de perles, orné de fleurs fraîches roses et vertes.",
        width: 2200,
        height: 2200,
        positionDesktop: "50% 42%",
        positionMobile: "50% 40%",
      },
    ],
    imageFit: "contain",
    imageRatio: "4 / 5",
  },
  {
    id: "prod-coeur-turquoise-cerise",
    slug: "coeur-turquoise-cerise",
    name: "Cœur turquoise et cerise",
    categoryId: "cakes",
    shortDescription:
      "Gâteau en cœur turquoise, bordures pochées crème et cerise confite.",
    description:
      "Un gâteau en forme de cœur glacé turquoise, bordé sur tout son contour de coquilles pochées ton crème. Une rosace et une cerise confite terminent le dessus. Le style reprend le vocabulaire des gâteaux vintage.",
    visibleDetails: [
      "Forme de cœur",
      "Bordures de coquilles pochées",
      "Rosace centrale",
      "Cerise confite",
      "Style vintage",
    ],
    occasionTags: ["anniversaire", "occasion"],
    featured: true,
    images: [
      {
        src: "/images/cakes/cake-05.webp",
        alt: "Gâteau en forme de cœur turquoise bordé de coquilles pochées crème, surmonté d'une rosace et d'une cerise confite.",
        width: 1657,
        height: 2200,
        positionDesktop: "50% 38%",
        positionMobile: "50% 36%",
      },
    ],
    imageFit: "contain",
    imageRatio: "4 / 5",
  },
  {
    id: "prod-ourson-nuages",
    slug: "ourson-nuages",
    name: "Ourson, nuages et petits cubes",
    categoryId: "cakes",
    shortDescription:
      "Gâteau haut bleu pâle avec ourson modelé, nuages et plaque personnalisée.",
    description:
      "Un gâteau haut au glaçage bleu très pâle, ponctué de nuages appliqués et de perles blanches. Sur le dessus, un ourson modelé tient un ballon en sucre au milieu de cubes décorés. Une plaque ronde porte la mention « baby Boy ».",
    visibleDetails: [
      "Gâteau haut",
      "Ourson modelé",
      "Nuages et cubes appliqués",
      "Ballon en sucre",
      "Plaque ronde personnalisée",
    ],
    occasionTags: ["bebe", "anniversaire"],
    featured: true,
    images: [
      {
        src: "/images/cakes/cake-03.webp",
        alt: "Gâteau haut bleu pâle décoré de nuages et de perles, surmonté d'un ourson modelé tenant un ballon, avec une plaque ronde portant la mention « baby Boy ».",
        width: 1650,
        height: 2200,
        positionDesktop: "50% 28%",
        positionMobile: "50% 26%",
      },
    ],
    imageFit: "contain",
    imageRatio: "4 / 5",
  },
  {
    id: "prod-rose-sucree-lettres-dorees",
    slug: "rose-sucree-lettres-dorees",
    name: "Rose sucrée et lettres dorées",
    categoryId: "cakes",
    shortDescription:
      "Gâteau jaune pâle, rose en sucre, miettes de chocolat et lettrage doré.",
    description:
      "Un gâteau rond au glaçage jaune pâle, ouvert sur le dessus par un décor de miettes de chocolat d'où s'élève une grande rose en sucre et ses feuilles. Un mot est appliqué en lettres dorées sur le côté.",
    visibleDetails: [
      "Rose en sucre montée sur tige",
      "Feuillage travaillé à la main",
      "Décor de miettes de chocolat",
      "Lettrage doré appliqué",
      "Glaçage lisse",
    ],
    occasionTags: ["occasion", "anniversaire"],
    featured: true,
    images: [
      {
        src: "/images/cakes/cake-06.webp",
        alt: "Gâteau rond au glaçage jaune pâle portant le mot « Mom » en lettres dorées, surmonté d'une grande rose en sucre plantée dans des miettes de chocolat.",
        width: 1650,
        height: 2200,
        positionDesktop: "50% 40%",
        positionMobile: "50% 38%",
      },
    ],
    imageFit: "contain",
    imageRatio: "4 / 5",
  },
  {
    id: "prod-gateau-personnalise-xo",
    slug: "gateau-personnalise-xo",
    name: "Gâteau personnalisé XO",
    categoryId: "cakes",
    shortDescription:
      "Gâteau personnalisé noir et rouge, décoré de rubans, de fleurs en crème et d’images imprimées comestibles.",
    description:
      "Une création audacieuse réalisée sur mesure avec une finition noire, des détails rouges, des rubans décoratifs et des images comestibles personnalisées. Les couleurs, le message et les éléments visuels peuvent être adaptés à l’occasion.\n\nChaque création est réalisée à la main. De légères variations peuvent apparaître selon le format, les couleurs et les éléments personnalisés.",
    visibleDetails: [
      "Finition noire mate",
      "Détails rouges et rubans",
      "Images comestibles personnalisées",
      "Pochage en relief",
      "Personnalisable sur demande",
    ],
    occasionTags: ["anniversaire", "occasion"],
    featured: true,
    images: [
      {
        src: "/images/products/weeknd-xo/weeknd-xo-01.webp",
        alt: "Gâteau personnalisé noir et rouge XO, vue de face",
        width: 640,
        height: 853,
        positionDesktop: "50% 45%",
        positionMobile: "50% 42%",
      },
      {
        src: "/images/products/weeknd-xo/weeknd-xo-02.webp",
        alt: "Gâteau personnalisé noir et rouge XO, vue de côté",
        width: 1080,
        height: 1440,
        positionDesktop: "50% 42%",
        positionMobile: "50% 40%",
      },
      {
        src: "/images/products/weeknd-xo/weeknd-xo-03.webp",
        alt: "Détails supérieurs du gâteau personnalisé XO",
        width: 640,
        height: 853,
        positionDesktop: "50% 40%",
        positionMobile: "50% 38%",
      },
    ],
    imageFit: "contain",
    imageRatio: "4 / 5",
  },
];

export const occasionFilters: { id: OccasionTag | "toutes"; label: string }[] =
  [
    { id: "toutes", label: "Toutes" },
    { id: "anniversaire", label: "Anniversaire" },
    { id: "bebe", label: "Bébé" },
    { id: "mariage", label: "Mariage" },
    { id: "occasion", label: "Occasion spéciale" },
  ];

export function getPrimaryImage(product: Product): ProductImage {
  return product.images[0];
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(categoryId: CategoryId): Product[] {
  return products.filter((product) => product.categoryId === categoryId);
}

export function getFeaturedProducts(limit = 4): Product[] {
  return products.filter((product) => product.featured).slice(0, limit);
}

export function getRelatedProducts(slug: string, limit = 3): Product[] {
  const current = getProductBySlug(slug);
  if (!current) return [];
  return products
    .filter(
      (product) =>
        product.slug !== slug && product.categoryId === current.categoryId,
    )
    .slice(0, limit);
}

export function getProductCategory(product: Product): Category | undefined {
  return getCategoryById(product.categoryId);
}

/** Enrichit les catégories avec l’image du premier produit si cover absente. */
export function getCategoriesWithCovers(): Array<
  Category & { image: string; productCount: number }
> {
  return categories.map((category) => {
    const categoryProducts = getProductsByCategory(category.id);
    const cover =
      category.image ??
      (categoryProducts[0]
        ? getPrimaryImage(categoryProducts[0]).src
        : null);
    return {
      ...category,
      image: cover ?? "",
      alt:
        category.image !== null
          ? category.alt
          : categoryProducts[0]
            ? getPrimaryImage(categoryProducts[0]).alt
            : category.alt,
      productCount: categoryProducts.length,
    };
  });
}

export function getHeroCarouselProducts(): Product[] {
  // Jusqu’à 5 créations, priorité si possible (une seule catégorie peuplée pour l’instant).
  return getFeaturedProducts(5);
}

export const customisableAspects = [
  "Les couleurs et l'harmonie générale",
  "Les dimensions et le nombre approximatif de parts",
  "La saveur et la garniture",
  "Le message ou le lettrage",
  "Le décor : fleurs, modelage, finitions",
];

/** Compatibilité : anciens imports `cakes` / `getCakeBySlug`. */
export type Cake = Product;
export const cakes = products;
export const cakeFilters = occasionFilters;
export const featuredCakes = getFeaturedProducts(3);
export const getCakeBySlug = getProductBySlug;
export function getCakeNeighbours(slug: string): {
  previous: Product | null;
  next: Product | null;
} {
  const index = products.findIndex((product) => product.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? products[index - 1] : null,
    next: index < products.length - 1 ? products[index + 1] : null,
  };
}

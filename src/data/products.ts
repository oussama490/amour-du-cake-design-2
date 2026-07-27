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
  /** Numeric price only when confirmed — never invented. */
  startingPrice?: number;
};

/**
 * Published creations. Photos removed from the site:
 * cake-01 (federation), cake-04 (people), cake-07 (Minecraft),
 * cake-08 (Chanel), cake-09 (Lamborghini).
 */
export const products: Product[] = [
  {
    id: "prod-lilas-fleurs-fraiches",
    slug: "lilas-fleurs-fraiches",
    name: "Lilac and fresh flowers",
    categoryId: "cakes",
    shortDescription:
      "Rectangular lilac cake with sculpted piping, pearls and fresh flowers.",
    description:
      "A rectangular cake iced in very pale lilac, fully piped with a pastry bag: wavy ribbons, shells, rosettes and small pearls. Pink and green fresh flowers extend the composition on top.",
    visibleDetails: [
      "Sculpted piping",
      "Raised ribbons and shells",
      "Fresh flowers",
      "Sugar pearls",
      "Rectangular format",
    ],
    occasionTags: ["occasion", "mariage"],
    featured: true,
    images: [
      {
        src: "/images/cakes/cake-02.webp",
        alt: "Rectangular lilac cake covered in sculpted piping and pearls, topped with pink and green fresh flowers.",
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
    name: "Turquoise heart and cherry",
    categoryId: "cakes",
    shortDescription:
      "Turquoise heart cake with cream piped borders and candied cherry.",
    description:
      "A heart-shaped cake iced turquoise, bordered all around with cream-toned piped shells. A rosette and candied cherry finish the top. The style draws on vintage cake vocabulary.",
    visibleDetails: [
      "Heart shape",
      "Piped shell borders",
      "Central rosette",
      "Candied cherry",
      "Vintage style",
    ],
    occasionTags: ["anniversaire", "occasion"],
    featured: true,
    images: [
      {
        src: "/images/cakes/cake-05.webp",
        alt: "Turquoise heart-shaped cake bordered with cream piped shells, topped with a rosette and candied cherry.",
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
    name: "Teddy bear, clouds and cubes",
    categoryId: "cakes",
    shortDescription:
      "Tall pale blue cake with modelled teddy bear, clouds and custom plaque.",
    description:
      "A tall cake in very pale blue icing, dotted with applied clouds and white pearls. On top, a modelled teddy bear holds a sugar balloon among decorative cubes. A round plaque reads « baby Boy ».",
    visibleDetails: [
      "Tall cake",
      "Modelled teddy bear",
      "Applied clouds and cubes",
      "Sugar balloon",
      "Custom round plaque",
    ],
    occasionTags: ["bebe", "anniversaire"],
    featured: true,
    images: [
      {
        src: "/images/cakes/cake-03.webp",
        alt: "Tall pale blue cake decorated with clouds and pearls, topped with a modelled teddy bear holding a balloon, with a round plaque reading « baby Boy ».",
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
    name: "Sugar rose and gold lettering",
    categoryId: "cakes",
    shortDescription:
      "Pale yellow cake, sugar rose, chocolate crumbs and gold lettering.",
    description:
      "A round cake in pale yellow icing, opened on top by a chocolate crumb décor from which a large sugar rose and its leaves rise. A word is applied in gold letters on the side.",
    visibleDetails: [
      "Sugar rose on stem",
      "Hand-piped foliage",
      "Chocolate crumb décor",
      "Applied gold lettering",
      "Smooth icing",
    ],
    occasionTags: ["occasion", "anniversaire"],
    featured: true,
    images: [
      {
        src: "/images/cakes/cake-06.webp",
        alt: "Round pale yellow iced cake with the word « Mom » in gold letters, topped with a large sugar rose set in chocolate crumbs.",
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
    name: "Custom XO cake",
    categoryId: "cakes",
    shortDescription:
      "Custom black and red cake with ribbons, cream flowers and edible printed images.",
    description:
      "A bold custom creation with a black finish, red details, decorative ribbons and personalized edible images. Colours, message and visual elements can be adapted to the occasion.\n\nEach creation is made by hand. Slight variations may appear depending on size, colours and personalized elements.",
    visibleDetails: [
      "Matte black finish",
      "Red details and ribbons",
      "Custom edible images",
      "Raised piping",
      "Customizable on request",
    ],
    occasionTags: ["anniversaire", "occasion"],
    featured: true,
    images: [
      {
        src: "/images/products/weeknd-xo/weeknd-xo-01.webp",
        alt: "Custom black and red XO cake, front view",
        width: 640,
        height: 853,
        positionDesktop: "50% 45%",
        positionMobile: "50% 42%",
      },
      {
        src: "/images/products/weeknd-xo/weeknd-xo-02.webp",
        alt: "Custom black and red XO cake, side view",
        width: 1080,
        height: 1440,
        positionDesktop: "50% 42%",
        positionMobile: "50% 40%",
      },
      {
        src: "/images/products/weeknd-xo/weeknd-xo-03.webp",
        alt: "Top details of the custom XO cake",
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
    { id: "toutes", label: "All" },
    { id: "anniversaire", label: "Birthday" },
    { id: "bebe", label: "Baby" },
    { id: "mariage", label: "Wedding" },
    { id: "occasion", label: "Special occasion" },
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

/** Enrichit les catégories avec l'image du premier produit si cover absente. */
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
  // Up to 5 creations, featured when possible (only one populated category for now).
  return getFeaturedProducts(5);
}

export const customisableAspects = [
  "Colours and overall palette",
  "Dimensions and approximate serving count",
  "Flavour and filling",
  "Message or lettering",
  "Décor: flowers, modelling, finishes",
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

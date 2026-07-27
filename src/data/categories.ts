export type CategoryId =
  | "smash-cakes"
  | "cupcakes"
  | "cakes"
  | "strawberries"
  | "gift-boxes"
  | "chocolate-boxes"
  | "chocoflan";

export type Category = {
  id: CategoryId;
  slug: string;
  name: string;
  description: string;
  /** Image de couverture — uniquement une vraie photo produit, jamais le logo. */
  image: string | null;
  alt: string;
};

/**
 * Catégories commerciales Amour du Cake.
 * Les images de couverture sont renseignées seulement quand une vraie photo
 * de la catégorie existe dans le catalogue (sinon `null`).
 */
export const categories: Category[] = [
  {
    id: "smash-cakes",
    slug: "smash-cakes",
    name: "Smash Cakes",
    description: "Small smash cakes for first celebrations and photo sessions.",
    image: null,
    alt: "Amour du Cake smash cake",
  },
  {
    id: "cupcakes",
    slug: "cupcakes",
    name: "Cupcakes",
    description: "Decorated cupcakes, sold individually or in assortments.",
    image: null,
    alt: "Amour du Cake cupcakes",
  },
  {
    id: "cakes",
    slug: "cakes",
    name: "Cakes",
    description:
      "Custom cakes for birthdays, celebrations and special occasions.",
    image: "/images/cakes/cake-02.webp",
    alt: "Custom lilac cake with fresh flowers",
  },
  {
    id: "strawberries",
    slug: "strawberries",
    name: "Strawberries",
    description: "Decorated strawberries and custom fruit preparations.",
    image: null,
    alt: "Amour du Cake decorated strawberries",
  },
  {
    id: "gift-boxes",
    slug: "gift-boxes",
    name: "Gift Boxes",
    description: "Sweet gift boxes prepared for giving.",
    image: null,
    alt: "Amour du Cake gift box",
  },
  {
    id: "chocolate-boxes",
    slug: "chocolate-boxes",
    name: "Chocolate Boxes",
    description: "Chocolate boxes and cocoa assortments.",
    image: null,
    alt: "Amour du Cake chocolate box",
  },
  {
    id: "chocoflan",
    slug: "chocoflan",
    name: "Chocoflan",
    description: "Chocoflan and hybrid chocolate-flan creations.",
    image: null,
    alt: "Amour du Cake chocoflan",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getCategoryById(id: CategoryId): Category | undefined {
  return categories.find((category) => category.id === id);
}

/** Catégories affichables dans le carrousel (image réelle ou au moins un produit). */
export function getBrowsableCategories(
  categoryIdsWithProducts: CategoryId[],
): Category[] {
  return categories.filter(
    (category) =>
      category.image !== null || categoryIdsWithProducts.includes(category.id),
  );
}

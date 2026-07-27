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
    description: "Petits gâteaux à smash pour premières fêtes et séances photo.",
    image: null,
    alt: "Smash cake Amour du Cake",
  },
  {
    id: "cupcakes",
    slug: "cupcakes",
    name: "Cupcakes",
    description: "Cupcakes décorés, à l’unité ou en assortiment.",
    image: null,
    alt: "Cupcakes Amour du Cake",
  },
  {
    id: "cakes",
    slug: "cakes",
    name: "Cakes",
    description: "Gâteaux personnalisés pour anniversaires, célébrations et occasions spéciales.",
    image: "/images/cakes/cake-02.webp",
    alt: "Gâteau personnalisé lilas et fleurs fraîches",
  },
  {
    id: "strawberries",
    slug: "strawberries",
    name: "Strawberries",
    description: "Fraises décorées et préparations fruitées sur mesure.",
    image: null,
    alt: "Fraises décorées Amour du Cake",
  },
  {
    id: "gift-boxes",
    slug: "gift-boxes",
    name: "Gift Boxes",
    description: "Coffrets cadeaux sucrés préparés pour offrir.",
    image: null,
    alt: "Coffret cadeau Amour du Cake",
  },
  {
    id: "chocolate-boxes",
    slug: "chocolate-boxes",
    name: "Chocolate Boxes",
    description: "Boîtes de chocolats et assortiments cacao.",
    image: null,
    alt: "Boîte de chocolats Amour du Cake",
  },
  {
    id: "chocoflan",
    slug: "chocoflan",
    name: "Chocoflan",
    description: "Chocoflan et créations hybrides chocolat-flan.",
    image: null,
    alt: "Chocoflan Amour du Cake",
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

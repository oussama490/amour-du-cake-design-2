/**
 * Point d’entrée de compatibilité.
 * Source de vérité : `src/data/products.ts` + `src/data/categories.ts`.
 */
export {
  cakes,
  cakeFilters,
  featuredCakes,
  getCakeBySlug,
  getCakeNeighbours,
  customisableAspects,
  products,
  occasionFilters,
  getPrimaryImage,
  getProductBySlug,
  getProductsByCategory,
  getFeaturedProducts,
  getRelatedProducts,
  getProductCategory,
  getCategoriesWithCovers,
  getHeroCarouselProducts,
  type Cake,
  type Product,
  type ProductImage,
  type ImageFit,
  type OccasionTag,
} from "./products";

export type CakeFilter = import("./products").OccasionTag | "toutes";

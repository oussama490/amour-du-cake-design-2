export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  occasion?: string;
  date?: string;
  source?: string;
  /** Mettre à true uniquement pour des avis réellement autorisés. */
  published: boolean;
};

/**
 * Aucun avis inventé. Remplir et publier (`published: true`) uniquement
 * avec des témoignages réels fournis par la cliente.
 */
export const testimonials: Testimonial[] = [
  // Exemple de structure (non publié) :
  // {
  //   id: "avis-1",
  //   quote: "…",
  //   author: "Prénom",
  //   occasion: "Anniversaire",
  //   published: true,
  // },
];

export function getPublishedTestimonials(): Testimonial[] {
  return testimonials.filter((item) => item.published && item.quote.trim());
}

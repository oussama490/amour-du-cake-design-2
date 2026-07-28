export type HeroSlide = {
  id: string;
  /**
   * Path to a compressed WebP file in public/images/hero/.
   * Next/Image optimization is disabled (images.unoptimized — see
   * next.config.ts): the file is served as-is, so each source must
   * already be a lightweight WebP (never a raw uncompressed JPEG).
   */
  image: string;
  alt: string;
  objectPosition: string;
  mobileObjectPosition: string;
  backgroundColor?: string;
};

/**
 * Hero photos — each shows a full creation (object-fit: contain),
 * never cropped. Hero text stays fixed (see HeroSlider) while photos
 * rotate, for a stable, immediate layout.
 */
export const heroSlides: HeroSlide[] = [
  {
    id: "fashion",
    image: "/images/hero/hero-fashion-cake.webp",
    alt: "Pink quilted handbag-shaped cake with gold logo and sugar rose on a white stand.",
    objectPosition: "50% 48%",
    mobileObjectPosition: "50% 52%",
    backgroundColor: "#FFFBF8",
  },
  {
    id: "mom",
    image: "/images/hero/hero-mom-cake.webp",
    alt: "Cream cake with Mom in gold lettering, coral rose and chocolate base.",
    objectPosition: "50% 42%",
    mobileObjectPosition: "50% 46%",
    backgroundColor: "#F5EFE9",
  },
  {
    id: "lamborghini",
    image: "/images/hero/hero-lamborghini-cake.webp",
    alt: "Black Lamborghini cake with gold logo and yellow miniature car on top.",
    objectPosition: "50% 45%",
    mobileObjectPosition: "50% 48%",
    backgroundColor: "#F5EFE9",
  },
  {
    id: "baby-boy",
    image: "/images/hero/hero-baby-boy-cake.webp",
    alt: "Pale blue Baby Boy cake with teddy bear, number 1 balloon, clouds and decorative cubes.",
    objectPosition: "50% 40%",
    mobileObjectPosition: "50% 44%",
    backgroundColor: "#FFFBF8",
  },
];

/** Automatic change every 4.5 s, crossfade 500 ms — calmer premium pace. */
export const AUTOPLAY_DELAY = 4500;
export const TRANSITION_DURATION = 500;

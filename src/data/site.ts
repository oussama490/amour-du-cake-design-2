export const siteName = "Amour du Cake";
export const siteCity = "Montreal";

/**
 * No confirmed custom domain yet. The fallback is for local development only
 * and must be replaced before public launch.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const siteDescription =
  "Handcrafted custom cakes made in Montreal. Describe your occasion, send a cake request, and receive a confirmation after review.";

export const requestDisclaimer =
  "Submitting a request does not guarantee the price, availability or date. Amour du Cake will contact you after verification.";

export type NavItem = {
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Creations", href: "/creations" },
  { label: "Custom", href: "/sur-mesure" },
  { label: "About", href: "/a-propos" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const orderCta: NavItem = { label: "Order", href: "/commander" };

export const legalNav: NavItem[] = [
  { label: "Privacy", href: "/confidentialite" },
  { label: "Terms", href: "/conditions" },
];

/**
 * Contact details. Only confirmed values may appear in customer-facing UI.
 * Unconfirmed fields stay null — never show ContentToConfirm in chrome.
 */
export const confirmedContact: {
  instagram: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
} = {
  instagram: "https://www.instagram.com/amour.du.cake/",
  email: null,
  phone: null,
  address: null,
};

/**
 * Indexable pages, in priority order. Excludes the internal sample page and
 * provisional or noindex legal pages until they are validated.
 */
export const indexableRoutes = [
  "/",
  "/creations",
  "/sur-mesure",
  "/commander",
  "/a-propos",
  "/faq",
  "/contact",
] as const;

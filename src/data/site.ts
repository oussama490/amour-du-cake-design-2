export const siteName = "Amour du Cake";
export const siteCity = "Montréal";

/**
 * Aucun nom de domaine n'est confirmé pour le moment. La valeur de repli sert
 * uniquement au développement local et doit être remplacée avant publication.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const siteDescription =
  "Création artisanale de gâteaux personnalisés faits maison à Montréal. Décrivez votre occasion, envoyez votre demande, recevez une confirmation.";

export const requestDisclaimer =
  "L'envoi d'une demande ne garantit pas le prix, la disponibilité ou la date. Amour du Cake communiquera avec vous après vérification.";

export type NavItem = {
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { label: "Accueil", href: "/" },
  { label: "Créations", href: "/creations" },
  { label: "Sur mesure", href: "/sur-mesure" },
  { label: "À propos", href: "/a-propos" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const orderCta: NavItem = { label: "Commander", href: "/commander" };

export const legalNav: NavItem[] = [
  { label: "Confidentialité", href: "/confidentialite" },
  { label: "Conditions", href: "/conditions" },
];

/**
 * Aucune coordonnée n'est confirmée dans les fichiers du projet.
 * Tant qu'une valeur reste `null`, l'interface affiche `ContentToConfirm`.
 */
export const confirmedContact: {
  instagram: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
} = {
  instagram: null,
  email: null,
  phone: null,
  address: null,
};

/**
 * Pages proposées à l'indexation, dans l'ordre de priorité. Exclut
 * l'échantillon interne ainsi que les pages légales, provisoires et en
 * `noindex` tant qu'elles ne sont pas validées.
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

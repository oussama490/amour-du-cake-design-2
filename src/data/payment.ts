/**
 * Statuts futurs du parcours commande → devis → paiement.
 * Aucun n'est encore connecté : ils documentent l'architecture d'interface
 * pour la phase backend, sans prétendre qu'un paiement fonctionne.
 */
export type OrderLifecycleStatus =
  | "Draft"
  | "Submitted"
  | "Under review"
  | "Quote sent"
  | "Awaiting payment"
  | "Confirmed"
  | "Completed"
  | "Cancelled";

export type FuturePaymentMode =
  | "full-fixed"
  | "quote-then-link"
  | "deposit-after-confirm"
  | "full-after-confirm";

/**
 * Modèle hybride prévu — affiché uniquement comme explication rassurante.
 * Aucun prix, acompte ni moyen de paiement n'est annoncé.
 */
export const hybridPaymentOutline = {
  title: "Comment le paiement fonctionnera",
  lead: "Aujourd'hui, vous envoyez une demande. Aucun paiement n'est pris sur le site.",
  points: [
    {
      title: "Création à partir d'une pièce présentée",
      body: "Une fois le projet confirmé ensemble, un lien de paiement sécurisé pourra être envoyé pour un règlement complet ou un acompte — selon ce qui aura été convenu.",
    },
    {
      title: "Création entièrement sur mesure",
      body: "La demande est d'abord étudiée. Le prix et la disponibilité sont confirmés par Amour du Cake, puis un lien de paiement pourra suivre.",
    },
    {
      title: "Vérification manuelle",
      body: "Chaque demande est lue avant toute confirmation. Rien n'est réservé ni facturé automatiquement.",
    },
  ],
  disclaimer:
    "Les modalités exactes (acompte, paiement complet, délais) seront précisées au moment de la confirmation. Elles ne sont pas encore affichées ici.",
} as const;

/** Clé localStorage du brouillon de demande — côté navigateur uniquement. */
export const ORDER_DRAFT_KEY = "amour-du-cake:order-draft:v3";

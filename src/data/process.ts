export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

/** Le parcours confirmé : demande, vérification, puis confirmation. */
export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Envoyer une demande",
    description:
      "Vous décrivez l'occasion, le nombre approximatif de personnes, vos couleurs, votre message et la date souhaitée. Une image d'inspiration peut être jointe.",
  },
  {
    number: "02",
    title: "Recevoir la confirmation",
    description:
      "Amour du Cake étudie la demande, puis revient vers vous avec le prix et la disponibilité. Rien n'est arrêté avant cet échange.",
  },
  {
    number: "03",
    title: "Organiser la réception",
    description:
      "Retrait ou livraison : les modalités se règlent ensemble une fois la création confirmée.",
  },
];

export type OrderPath = {
  title: string;
  description: string;
  href: string;
  cta: string;
};

/** Les deux points d'entrée du parcours commercial. */
export const orderPaths: OrderPath[] = [
  {
    title: "Partir d'une création",
    description:
      "Vous avez repéré une pièce qui vous parle. Elle devient le point de départ, puis se transforme selon votre occasion, vos couleurs et votre message.",
    href: "/creations",
    cta: "Voir les créations",
  },
  {
    title: "Créer entièrement sur mesure",
    description:
      "Vous avez une idée, une ambiance ou une image en tête. Vous la décrivez, et la création se construit à partir de votre demande.",
    href: "/sur-mesure",
    cta: "Découvrir le sur-mesure",
  },
];

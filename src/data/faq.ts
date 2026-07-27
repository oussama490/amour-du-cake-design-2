export type FaqItem = {
  id: string;
  question: string;
  /** `null` lorsque la réponse dépend d'une information non confirmée. */
  answer: string | null;
};

export type FaqTheme = {
  id: string;
  title: string;
  items: FaqItem[];
};

export const faqThemes: FaqTheme[] = [
  {
    id: "demande-et-confirmation",
    title: "Demande et confirmation",
    items: [
      {
        id: "comment-commander",
        question: "Comment se passe une demande ?",
        answer:
          "Vous remplissez le formulaire de commande en décrivant l'occasion, le nombre approximatif de personnes, vos préférences et la date souhaitée. Amour du Cake étudie la demande, puis revient vers vous pour confirmer le prix et la disponibilité.",
      },
      {
        id: "demande-vaut-commande",
        question: "Ma demande vaut-elle une commande confirmée ?",
        answer:
          "Non. L'envoi d'une demande ne garantit ni le prix, ni la disponibilité, ni la date. La commande n'existe qu'une fois qu'Amour du Cake vous a répondu et que vous avez confirmé ensemble.",
      },
      {
        id: "paiement-en-ligne",
        question: "Puis-je payer directement sur le site ?",
        answer:
          "Non. Le site sert à envoyer une demande détaillée, pas à acheter immédiatement. Les modalités de règlement se discutent après la confirmation.",
      },
      {
        id: "delai-de-reponse",
        question: "Sous quel délai vais-je recevoir une réponse ?",
        answer: null,
      },
    ],
  },
  {
    id: "personnalisation",
    title: "Personnalisation",
    items: [
      {
        id: "elements-personnalisables",
        question: "Qu'est-ce qui peut être personnalisé ?",
        answer:
          "L'occasion, les couleurs, les dimensions, la saveur, le message et le décor se discutent au cas par cas. Une création présentée dans la galerie peut servir de point de départ et être adaptée.",
      },
      {
        id: "image-inspiration",
        question: "Puis-je envoyer une image d'inspiration ?",
        answer:
          "Oui. Le formulaire prévoit une zone pour joindre une image. Elle sert à comprendre l'ambiance, les couleurs et le style que vous recherchez.",
      },
      {
        id: "copie-exacte",
        question: "Mon gâteau sera-t-il la copie exacte de l'image envoyée ?",
        answer:
          "Non. Une image guide le travail, mais chaque pièce est faite à la main et réinterprétée. Le résultat s'inspire de votre référence sans la reproduire à l'identique.",
      },
      {
        id: "saveurs-disponibles",
        question: "Quelles saveurs et garnitures sont proposées ?",
        answer: null,
      },
      {
        id: "tailles-et-parts",
        question: "Quelles tailles et combien de parts sont possibles ?",
        answer: null,
      },
    ],
  },
  {
    id: "prix",
    title: "Prix",
    items: [
      {
        id: "affichage-des-prix",
        question: "Pourquoi aucun prix n'est affiché ?",
        answer:
          "Chaque pièce est différente : la taille, le décor et le temps de travail varient d'une demande à l'autre. Le prix est communiqué après l'étude de votre demande.",
      },
      {
        id: "grille-tarifaire",
        question: "Existe-t-il une fourchette de prix indicative ?",
        answer: null,
      },
      {
        id: "acompte",
        question: "Un acompte est-il demandé ?",
        answer: null,
      },
    ],
  },
  {
    id: "delais",
    title: "Délais",
    items: [
      {
        id: "delai-minimum",
        question: "Combien de temps à l'avance faut-il commander ?",
        answer: null,
      },
      {
        id: "demande-urgente",
        question: "Les demandes de dernière minute sont-elles acceptées ?",
        answer: null,
      },
    ],
  },
  {
    id: "retrait-et-livraison",
    title: "Retrait et livraison",
    items: [
      {
        id: "retrait-ou-livraison",
        question: "Retrait ou livraison ?",
        answer:
          "Les deux se discutent. Vous indiquez votre préférence dans le formulaire, et les modalités sont réglées ensemble une fois la création confirmée.",
      },
      {
        id: "zone-de-livraison",
        question: "Quelle est la zone de livraison ?",
        answer: null,
      },
      {
        id: "adresse-de-retrait",
        question: "Où se fait le retrait ?",
        answer: null,
      },
    ],
  },
  {
    id: "allergenes",
    title: "Allergènes",
    items: [
      {
        id: "allergenes-presents",
        question: "Quels allergènes sont présents dans les préparations ?",
        answer: null,
      },
      {
        id: "adaptations-alimentaires",
        question: "Les demandes sans gluten ou sans lactose sont-elles possibles ?",
        answer: null,
      },
    ],
  },
  {
    id: "modification-et-annulation",
    title: "Modification et annulation",
    items: [
      {
        id: "modifier-une-demande",
        question: "Puis-je modifier ma demande après l'avoir envoyée ?",
        answer: null,
      },
      {
        id: "annuler-une-commande",
        question: "Comment annuler une commande confirmée ?",
        answer: null,
      },
    ],
  },
];

export type FaqItem = {
  id: string;
  question: string;
  /** `null` when the answer depends on information that is not yet confirmed. */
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
    title: "Request and confirmation",
    items: [
      {
        id: "comment-commander",
        question: "How does a cake request work?",
        answer:
          "You fill out the order form with the occasion, an approximate guest count, your preferences and the preferred date. Amour du Cake reviews the request, then replies to confirm the price and availability.",
      },
      {
        id: "demande-vaut-commande",
        question: "Does my request confirm an order?",
        answer:
          "No. Sending a request does not guarantee the price, availability or date. An order exists only after Amour du Cake has replied and you have confirmed the details together.",
      },
      {
        id: "paiement-en-ligne",
        question: "Can I pay directly on the website?",
        answer:
          "No. The website is for sending a detailed cake request, not for buying immediately. Payment arrangements are discussed after confirmation.",
      },
      {
        id: "delai-de-reponse",
        question: "How quickly will I receive a reply?",
        answer: null,
      },
    ],
  },
  {
    id: "personnalisation",
    title: "Customization",
    items: [
      {
        id: "elements-personnalisables",
        question: "What can be customized?",
        answer:
          "The occasion, colours, size, flavour, message and décor are discussed case by case. A creation shown in the gallery can serve as a starting point and be adapted.",
      },
      {
        id: "image-inspiration",
        question: "Can I send an inspiration image?",
        answer:
          "Yes. The form includes a place to attach an image. It helps convey the mood, colours and style you are looking for.",
      },
      {
        id: "copie-exacte",
        question: "Will my cake be an exact copy of the image I send?",
        answer:
          "No. An image guides the work, but every piece is handmade and reinterpreted. The result takes inspiration from your reference without reproducing it exactly.",
      },
      {
        id: "saveurs-disponibles",
        question: "Which flavours and fillings are available?",
        answer: null,
      },
      {
        id: "tailles-et-parts",
        question: "Which sizes and how many servings are possible?",
        answer: null,
      },
    ],
  },
  {
    id: "prix",
    title: "Pricing",
    items: [
      {
        id: "affichage-des-prix",
        question: "Why are no prices listed?",
        answer:
          "Every piece is different: size, décor and making time vary from one request to another. The price is shared after your request has been reviewed.",
      },
      {
        id: "grille-tarifaire",
        question: "Is there an indicative price range?",
        answer: null,
      },
      {
        id: "acompte",
        question: "Is a deposit required?",
        answer: null,
      },
    ],
  },
  {
    id: "delais",
    title: "Lead times",
    items: [
      {
        id: "delai-minimum",
        question: "How far in advance should I order?",
        answer: null,
      },
      {
        id: "demande-urgente",
        question: "Are last-minute requests accepted?",
        answer: null,
      },
    ],
  },
  {
    id: "retrait-et-livraison",
    title: "Pickup and delivery",
    items: [
      {
        id: "retrait-ou-livraison",
        question: "Pickup or delivery?",
        answer:
          "Both can be discussed. You note your preference in the form, and the arrangements are settled together once the creation is confirmed.",
      },
      {
        id: "zone-de-livraison",
        question: "What is the delivery area?",
        answer: null,
      },
      {
        id: "adresse-de-retrait",
        question: "Where is pickup?",
        answer: null,
      },
    ],
  },
  {
    id: "allergenes",
    title: "Allergens",
    items: [
      {
        id: "allergenes-presents",
        question: "Which allergens are present in the cakes?",
        answer: null,
      },
      {
        id: "adaptations-alimentaires",
        question: "Are gluten-free or lactose-free requests possible?",
        answer: null,
      },
    ],
  },
  {
    id: "modification-et-annulation",
    title: "Changes and cancellation",
    items: [
      {
        id: "modifier-une-demande",
        question: "Can I change my request after sending it?",
        answer: null,
      },
      {
        id: "annuler-une-commande",
        question: "How do I cancel a confirmed order?",
        answer: null,
      },
    ],
  },
];

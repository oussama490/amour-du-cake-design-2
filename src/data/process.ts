export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

/** Confirmed journey: request, review, then confirmation. */
export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Send a request",
    description:
      "Describe the occasion, an approximate guest count, your colours, your message and the preferred date. You may attach an inspiration image.",
  },
  {
    number: "02",
    title: "Receive confirmation",
    description:
      "Amour du Cake reviews the request, then replies with the price and availability. Nothing is finalized before that exchange.",
  },
  {
    number: "03",
    title: "Arrange pickup or delivery",
    description:
      "Pickup or delivery: arrangements are settled together once the creation is confirmed.",
  },
];

export type OrderPath = {
  title: string;
  description: string;
  href: string;
  cta: string;
};

/** The two commercial entry points. */
export const orderPaths: OrderPath[] = [
  {
    title: "Start from a creation",
    description:
      "You found a piece that speaks to you. It becomes the starting point, then adapts to your occasion, colours and message.",
    href: "/creations",
    cta: "Browse creations",
  },
  {
    title: "Create fully custom",
    description:
      "You have an idea, a mood or an image in mind. You describe it, and the creation is built from your request.",
    href: "/sur-mesure",
    cta: "Explore custom cakes",
  },
];

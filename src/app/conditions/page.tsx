import type { Metadata } from "next";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Draft terms for Amour du Cake: nature of the service, scope of a request, pricing and availability.",
  robots: { index: false, follow: true },
};

const sections: LegalSection[] = [
  {
    id: "statut",
    title: "Status of this document",
    body: [
      "This text is a working structure to prepare the final terms. It must be reviewed and validated before publication.",
    ],
  },
  {
    id: "nature-du-service",
    title: "Nature of the service",
    body: [
      "Amour du Cake is a handmade custom cake studio. The site lets you send a detailed request: it is not an online shop and no payment is processed here.",
    ],
  },
  {
    id: "portee-de-la-demande",
    title: "What a request commits you to",
    body: [
      "Sending a request is not an order. It does not guarantee price, availability or your preferred date.",
      "An order exists only after review by Amour du Cake and agreement from both parties.",
    ],
  },
  {
    id: "prix-et-disponibilite",
    title: "Pricing and availability",
    body: [
      "No prices are shown on the site: size, décor and labour time vary from one request to another. Price is shared after the request is reviewed.",
      "Date availability is checked case by case.",
    ],
    confirm: "Deposit, terms and payment methods",
  },
  {
    id: "inspiration",
    title: "Inspiration images",
    body: [
      "An image you share serves as a visual reference. Because every piece is made by hand, the result is inspired by that reference without being an exact reproduction.",
      "By sharing an image, you confirm you may share it for this purpose.",
    ],
  },
  {
    id: "modification-annulation",
    title: "Changes and cancellation",
    body: [
      "Terms for changing or cancelling a confirmed order will be specified here.",
    ],
    confirm: "Timelines and terms for changes or cancellation",
  },
  {
    id: "allergenes",
    title: "Allergens",
    body: [
      "Information about ingredients, allergens and possible cross-contamination will be specified here. No guarantee can be offered before that validation.",
    ],
    confirm: "Allergens, traces and dietary adaptations",
  },
  {
    id: "photographies",
    title: "Photographs of creations",
    body: [
      "Photographs on the site show creations that were actually made. Terms for their use, and for pieces with identifiable elements or third-party brands, remain to be finalized.",
    ],
    confirm: "Rights to use photographs",
  },
];

export default function ConditionsPage() {
  return (
    <LegalDocument
      label="Terms"
      title="Terms"
      lead="How a request works, what it commits you to and what remains to be confirmed."
      sections={sections}
    />
  );
}

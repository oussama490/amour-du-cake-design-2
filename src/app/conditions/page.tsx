import type { Metadata } from "next";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Conditions",
  description:
    "Structure provisoire des conditions d'Amour du Cake : nature du service, portée d'une demande, prix et disponibilité.",
  robots: { index: false, follow: true },
};

const sections: LegalSection[] = [
  {
    id: "statut",
    title: "Statut de ce document",
    body: [
      "Ce texte est une structure de travail destinée à préparer les conditions définitives. Il devra être relu et validé avant toute publication.",
    ],
  },
  {
    id: "nature-du-service",
    title: "Nature du service",
    body: [
      "Amour du Cake est une activité artisanale de création de gâteaux personnalisés. Le site permet d'envoyer une demande détaillée : il ne s'agit pas d'une boutique en ligne et aucun paiement n'y est effectué.",
    ],
  },
  {
    id: "portee-de-la-demande",
    title: "Ce qu'une demande engage",
    body: [
      "L'envoi d'une demande ne constitue pas une commande. Elle ne garantit ni le prix, ni la disponibilité, ni la date souhaitée.",
      "La commande n'existe qu'après vérification par Amour du Cake et accord des deux parties.",
    ],
  },
  {
    id: "prix-et-disponibilite",
    title: "Prix et disponibilité",
    body: [
      "Aucun prix n'est affiché sur le site : la taille, le décor et le temps de travail varient d'une demande à l'autre. Le prix est communiqué après l'étude de la demande.",
      "La disponibilité d'une date est vérifiée au cas par cas.",
    ],
    confirm: "Acompte, modalités et moyens de règlement",
  },
  {
    id: "inspiration",
    title: "Images d'inspiration",
    body: [
      "Une image transmise sert de référence visuelle. Chaque pièce étant faite à la main, le résultat s'inspire de cette référence sans en être une reproduction exacte.",
      "En transmettant une image, vous confirmez pouvoir la partager à cette fin.",
    ],
  },
  {
    id: "modification-annulation",
    title: "Modification et annulation",
    body: [
      "Les conditions de modification et d'annulation d'une commande confirmée seront précisées ici.",
    ],
    confirm: "Délais et conditions de modification ou d'annulation",
  },
  {
    id: "allergenes",
    title: "Allergènes",
    body: [
      "Les informations relatives aux ingrédients, aux allergènes et aux éventuelles traces seront précisées ici. Aucune garantie ne peut être avancée avant cette validation.",
    ],
    confirm: "Allergènes, traces et adaptations alimentaires",
  },
  {
    id: "photographies",
    title: "Photographies des créations",
    body: [
      "Les photographies présentées sur le site montrent des créations réellement réalisées. Les conditions de leur utilisation, ainsi que celles des pièces comportant des éléments identifiables ou des marques tierces, restent à arrêter.",
    ],
    confirm: "Droits d'utilisation des photographies",
  },
];

export default function ConditionsPage() {
  return (
    <LegalDocument
      label="Conditions"
      title="Conditions"
      lead="Comment fonctionne une demande, ce qu'elle engage et ce qui reste à confirmer."
      sections={sections}
    />
  );
}

import type { Metadata } from "next";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Confidentialité",
  description:
    "Structure provisoire de la politique de confidentialité d'Amour du Cake, à valider avant toute collecte réelle de données.",
  robots: { index: false, follow: true },
};

const sections: LegalSection[] = [
  {
    id: "statut",
    title: "Statut de ce document",
    body: [
      "Ce texte est une structure de travail. Il décrit l'état actuel du site et prépare la version définitive, qui devra être relue et validée avant toute mise en ligne publique.",
      "Aucune formulation présentée ici ne doit être considérée comme un engagement juridique définitif.",
    ],
  },
  {
    id: "donnees-collectees",
    title: "Données collectées aujourd'hui",
    body: [
      "Dans son état actuel, le site ne transmet aucune donnée. Le formulaire de commande conserve vos réponses uniquement dans la mémoire de votre navigateur, le temps de la visite. Le formulaire de contact n'est relié à aucune boîte de réception.",
      "Une image d'inspiration sélectionnée reste également dans votre navigateur : elle n'est ni téléversée, ni stockée, ni transmise.",
    ],
  },
  {
    id: "evolution",
    title: "Ce qui changera avec la mise en service",
    body: [
      "Lorsque l'envoi réel des demandes sera activé, les informations que vous saisissez seront transmises à Amour du Cake afin de répondre à votre demande. La liste exacte des données, leur destinataire et leur durée de conservation seront précisées ici.",
    ],
    confirm: "Destinataires, hébergement et durée de conservation",
  },
  {
    id: "finalites",
    title: "Finalités du traitement",
    body: [
      "Les informations demandées servent à comprendre le projet, à vérifier la faisabilité et à revenir vers vous. Toute autre finalité, notamment commerciale, devra être décrite explicitement.",
    ],
    confirm: "Usage à des fins d'information ou de promotion",
  },
  {
    id: "droits",
    title: "Vos droits",
    body: [
      "Vous pourrez demander l'accès, la correction ou la suppression des informations vous concernant. La procédure et le point de contact seront indiqués ici.",
    ],
    confirm: "Point de contact pour l'exercice des droits",
  },
  {
    id: "temoins",
    title: "Témoins et mesure d'audience",
    body: [
      "Le site n'utilise aujourd'hui aucun témoin de suivi ni outil de mesure d'audience. Si un tel outil est ajouté, il sera mentionné ici avant sa mise en service.",
    ],
  },
];

export default function ConfidentialitePage() {
  return (
    <LegalDocument
      label="Confidentialité"
      title="Politique de confidentialité"
      lead="Ce que le site fait — et ne fait pas — de vos informations, dans son état actuel."
      sections={sections}
    />
  );
}

import type { Metadata } from "next";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "Draft privacy policy structure for Amour du Cake, to be validated before any real data collection.",
  robots: { index: false, follow: true },
};

const sections: LegalSection[] = [
  {
    id: "statut",
    title: "Status of this document",
    body: [
      "This text is a working structure. It describes the site's current state and prepares the final version, which must be reviewed and validated before any public launch.",
      "Nothing presented here should be considered a final legal commitment.",
    ],
  },
  {
    id: "donnees-collectees",
    title: "Data collected today",
    body: [
      "In its current state, the site does not transmit any data. The order form keeps your answers only in your browser for the duration of your visit. The contact form is not connected to any inbox.",
      "A selected inspiration image also stays in your browser: it is not uploaded, stored or transmitted.",
    ],
  },
  {
    id: "evolution",
    title: "What will change when the service goes live",
    body: [
      "When real request submission is enabled, the information you enter will be sent to Amour du Cake so your request can be answered. The exact list of data, recipients and retention period will be specified here.",
    ],
    confirm: "Recipients, hosting and retention period",
  },
  {
    id: "finalites",
    title: "Purpose of processing",
    body: [
      "The information requested is used to understand the project, check feasibility and get back to you. Any other purpose, including marketing, must be described explicitly.",
    ],
    confirm: "Use for informational or promotional purposes",
  },
  {
    id: "droits",
    title: "Your rights",
    body: [
      "You may request access to, correction of or deletion of information about you. The procedure and contact point will be listed here.",
    ],
    confirm: "Contact for exercising your rights",
  },
  {
    id: "temoins",
    title: "Cookies and analytics",
    body: [
      "The site currently uses no tracking cookies or analytics tools. If such a tool is added, it will be mentioned here before it goes live.",
    ],
  },
];

export default function ConfidentialitePage() {
  return (
    <LegalDocument
      label="Privacy"
      title="Privacy policy"
      lead="What the site does — and does not do — with your information in its current state."
      sections={sections}
    />
  );
}

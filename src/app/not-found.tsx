import type { Metadata } from "next";
import Button from "@/components/Button";
import EditorialLabel from "@/components/EditorialLabel";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-wide px-sm py-3xl lg:px-lg">
      <EditorialLabel>Erreur 404</EditorialLabel>
      <h1 className="mt-md max-w-[20ch] font-display text-[clamp(2.2rem,1.4rem+4vw,4rem)] font-light leading-[1.05] text-balance text-ink-strong">
        Cette page n&apos;existe pas.
      </h1>
      <div className="mt-lg h-px max-w-[20rem] bg-line-strong" />
      <p className="mt-md max-w-reading leading-relaxed text-ink-muted">
        Le lien est peut-être incomplet, ou la page a changé d&apos;adresse.
      </p>
      <div className="mt-lg flex flex-wrap gap-sm">
        <Button href="/">Retour à l&apos;accueil</Button>
        <Button href="/creations" variant="outline">
          Voir les créations
        </Button>
      </div>
    </section>
  );
}

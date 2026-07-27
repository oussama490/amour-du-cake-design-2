import type { Metadata } from "next";
import { Suspense } from "react";
import Button from "@/components/Button";
import CreationsCatalog from "@/components/CreationsCatalog";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Créations",
  description:
    "Catalogue des créations Amour du Cake : gâteaux personnalisés et autres catégories. Chaque pièce peut servir de point de départ à une demande.",
};

type CreationsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function CreationsPage({
  searchParams,
}: CreationsPageProps) {
  const params = await searchParams;
  const raw = params.category;
  const initialCategory = Array.isArray(raw) ? raw[0] : raw;

  return (
    <>
      <PageHero
        label="Le catalogue"
        title={
          <>
            Des pièces uniques,
            <br className="hidden sm:block" /> jamais deux fois les mêmes.
          </>
        }
        lead="Parcourez les catégories et choisissez une création comme point de départ. Les couleurs, le format et le décor se personnalisent ensuite avec vous."
        aside={
          <Button href="/commander" size="lg">
            Commander maintenant
          </Button>
        }
      />

      <section className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
        <Suspense
          fallback={
            <p className="text-ink-muted">Chargement du catalogue…</p>
          }
        >
          <CreationsCatalog initialCategory={initialCategory} />
        </Suspense>
      </section>

      <section className="border-t border-line-hairline bg-surface-brand">
        <div className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
          <div className="grid gap-lg lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="font-display text-[clamp(1.6rem,1.1rem+2.2vw,2.8rem)] font-light leading-[1.1] text-balance text-ink-strong">
                Rien ici ne correspond exactement à votre idée&nbsp;?
                C&apos;est normal.
              </p>
              <p className="mt-md max-w-reading text-base leading-relaxed text-pretty text-ink-muted md:text-lg">
                Ces photographies montrent des demandes passées, pas un
                catalogue figé. Une création entièrement nouvelle se construit
                de la même façon : à partir de ce que vous décrivez.
              </p>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
              <div className="flex flex-wrap gap-sm">
                <Button href="/sur-mesure" size="lg">
                  Le sur-mesure
                </Button>
                <Button href="/commander" variant="outline" size="lg">
                  Commander
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

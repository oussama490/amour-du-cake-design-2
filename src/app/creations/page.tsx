import type { Metadata } from "next";
import { Suspense } from "react";
import Button from "@/components/Button";
import CreationsCatalog from "@/components/CreationsCatalog";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Creations",
  description:
    "Amour du Cake catalogue: custom cakes and other categories. Each piece can serve as a starting point for a request.",
};

export default function CreationsPage() {
  return (
    <>
      <PageHero
        label="The catalogue"
        title={
          <>
            Unique pieces,
            <br className="hidden sm:block" /> never quite the same twice.
          </>
        }
        lead="Browse categories and choose a creation as your starting point. Colours, size and décor are customized with you afterward."
        aside={
          <Button href="/commander" size="lg">
            Order now
          </Button>
        }
      />

      <section className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
        <Suspense
          fallback={
            <p className="text-ink-muted">Loading catalogue…</p>
          }
        >
          <CreationsCatalog />
        </Suspense>
      </section>

      <section className="border-t border-line-hairline bg-surface-brand">
        <div className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
          <div className="grid gap-lg lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="font-display text-[clamp(1.6rem,1.1rem+2.2vw,2.8rem)] font-light leading-[1.1] text-balance text-ink-strong">
                Nothing here matches your idea exactly?
                That&apos;s normal.
              </p>
              <p className="mt-md max-w-reading text-base leading-relaxed text-pretty text-ink-muted md:text-lg">
                These photos show past requests, not a fixed catalogue. A
                completely new creation is built the same way: from what you
                describe.
              </p>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
              <div className="flex flex-wrap gap-sm">
                <Button href="/sur-mesure" size="lg">
                  Custom cakes
                </Button>
                <Button href="/commander" variant="outline" size="lg">
                  Order
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

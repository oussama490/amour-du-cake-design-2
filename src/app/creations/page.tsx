import type { Metadata } from "next";
import { Suspense } from "react";
import Button from "@/components/Button";
import CreationsCatalog from "@/components/CreationsCatalog";
import EditorialLabel from "@/components/EditorialLabel";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Creations",
  description:
    "Browse Amour du Cake creations: handmade custom cakes photographed as they were made. Use any piece as a starting point for your request.",
};

export default function CreationsPage() {
  return (
    <>
      <section className="border-b border-line-hairline bg-surface-brand">
        <div className="mx-auto max-w-wide px-sm py-lg lg:px-lg lg:py-xl">
          <div className="grid gap-md lg:grid-cols-12 lg:items-end lg:gap-lg">
            <div className="lg:col-span-7">
              <Reveal>
                <EditorialLabel>The catalogue</EditorialLabel>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="mt-sm font-display text-[clamp(2rem,1.15rem+3.6vw,3.6rem)] font-light leading-[1.05] tracking-[-0.015em] text-balance text-ink-strong">
                  Creations from the atelier
                </h1>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={140}>
                <p className="max-w-[42ch] text-base leading-relaxed text-pretty text-ink-muted md:text-lg">
                  Real cakes, made by hand in Montreal. Browse past work, then
                  request a piece inspired by what you see — colours, size and
                  décor are refined with you.
                </p>
              </Reveal>
            </div>
          </div>
          <Reveal variant="line" delay={200} className="mt-lg h-px bg-line-strong" />
        </div>
      </section>

      <section className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
        <Suspense
          fallback={<p className="text-ink-muted">Loading catalogue…</p>}
        >
          <CreationsCatalog />
        </Suspense>
      </section>

      <section className="border-t border-line-hairline bg-surface-brand">
        <div className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
          <div className="grid gap-lg lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="font-display text-[clamp(1.6rem,1.1rem+2.2vw,2.8rem)] font-light leading-[1.1] text-balance text-ink-strong">
                Looking for something entirely your own?
              </p>
              <p className="mt-md max-w-reading text-base leading-relaxed text-pretty text-ink-muted md:text-lg">
                These photos show past requests, not a fixed menu. A new creation
                starts the same way: from what you describe.
              </p>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
              <div className="flex flex-wrap gap-sm">
                <Button href="/sur-mesure" size="lg">
                  Custom cakes
                </Button>
                <Button href="/commander" variant="outline" size="lg">
                  Start a request
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

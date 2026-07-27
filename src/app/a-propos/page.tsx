import type { Metadata } from "next";
import Button from "@/components/Button";
import ContentToConfirm from "@/components/ContentToConfirm";
import EditorialLabel from "@/components/EditorialLabel";
import Reveal from "@/components/Reveal";
import { siteCity, siteName } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `${siteName} is a handmade custom cake studio in ${siteCity}.`,
};

export default function AProposPage() {
  return (
    <>
      <section className="border-b border-line-hairline bg-surface-brand">
        <div className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
          <Reveal>
            <EditorialLabel>About</EditorialLabel>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-md max-w-[18ch] font-display text-[clamp(2.4rem,1.4rem+5vw,5rem)] font-light leading-[0.98] tracking-[-0.02em] text-balance text-ink-strong">
              A bakery <em className="italic text-ink-brand">on a human scale</em>.
            </h1>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
        <div className="grid gap-xl lg:grid-cols-12 lg:gap-lg">
          <Reveal className="lg:col-span-5">
            <p className="font-display text-[clamp(1.4rem,1.1rem+1.4vw,2rem)] font-light leading-[1.25] text-balance text-ink-strong">
              Amour du Cake is a {siteCity} studio: custom cakes, handmade, one
              piece at a time.
            </p>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={100}>
              <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
                The approach
              </h2>
              <p className="mt-md max-w-reading leading-relaxed text-pretty text-ink-muted">
                Nothing here comes off an assembly line. Every order is prepared
                separately, decorated by hand and finished just before it is
                delivered. It is slower than mass production, and that is
                intentional.
              </p>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-xl h-px w-full bg-line-strong" />
              <h2 className="mt-lg text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
                Why customization matters
              </h2>
              <p className="mt-md max-w-reading leading-relaxed text-pretty text-ink-muted">
                A cake rarely arrives alone: there is an occasion behind it,
                people, sometimes a colour or a word that matters more than
                anything else. That is why a request begins with questions
                rather than a catalogue.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-xl h-px w-full bg-line-strong" />
              <h2 className="mt-lg text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
                Based in {siteCity}
              </h2>
              <p className="mt-md max-w-reading leading-relaxed text-pretty text-ink-muted">
                The studio is based in {siteCity} and orders are arranged for
                pickup or delivery, depending on what works best.
              </p>
              <ContentToConfirm
                subject="Service area and pickup location"
                className="mt-md max-w-reading"
              />
            </Reveal>
          </div>
        </div>
      </div>

      <section className="border-y border-line-hairline bg-surface-brand">
        <div className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
          <div className="grid gap-xl lg:grid-cols-12 lg:gap-lg">
            <Reveal className="lg:col-span-5">
              <div className="flex aspect-[3/4] flex-col items-center justify-center gap-md rounded-frame border border-dashed border-line-strong bg-surface-mat p-lg text-center">
                <span className="text-xs uppercase tracking-[0.2em] text-ink-brand">
                  Photo placeholder
                </span>
                <p className="max-w-[28ch] text-sm leading-relaxed text-ink-muted">
                  Portrait of the founder or a view of the studio, to be provided.
                </p>
              </div>
            </Reveal>

            <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
              <Reveal delay={120}>
                <EditorialLabel number="—">Her story</EditorialLabel>
                <h2 className="mt-md font-display text-[clamp(1.6rem,1.2rem+2vw,2.6rem)] font-light leading-tight text-balance text-ink-strong">
                  This page still awaits the essentials: her words.
                </h2>
                <p className="mt-md max-w-reading leading-relaxed text-pretty text-ink-muted">
                  The journey, the beginnings, what drew her to this craft: this
                  section will be written with the founder, not in her place. The
                  space is ready to welcome it.
                </p>
                <ContentToConfirm
                  subject="Founder's story and year started"
                  className="mt-md max-w-reading"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
        <div className="flex flex-wrap items-center justify-between gap-lg">
          <Reveal>
            <p className="max-w-[24ch] font-display text-[clamp(1.6rem,1.2rem+2vw,2.6rem)] font-light leading-tight text-balance text-ink-strong">
              Have an occasion in mind?
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="flex flex-wrap gap-sm">
              <Button href="/commander" size="lg">
                Start my request
              </Button>
              <Button href="/creations" variant="outline" size="lg">
                View creations
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

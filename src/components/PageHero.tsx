import type { ReactNode } from "react";
import EditorialLabel from "./EditorialLabel";
import Reveal from "./Reveal";

type PageHeroProps = {
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Contenu secondaire (CTA, etc.). */
  aside?: ReactNode;
};

export default function PageHero({ label, title, lead, aside }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line-hairline bg-surface-brand">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-accent-blush/25 blur-3xl"
      />
      <div className="relative mx-auto max-w-wide px-sm py-lg lg:px-lg lg:py-xl">
        <div className="grid gap-md lg:grid-cols-12 lg:items-end lg:gap-lg">
          <div className="lg:col-span-7">
            <Reveal>
              <EditorialLabel>{label}</EditorialLabel>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-sm font-display text-[clamp(2rem,1.15rem+3.6vw,3.6rem)] font-light leading-[1.05] tracking-[-0.015em] text-balance text-ink-strong">
                {title}
              </h1>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            {lead ? (
              <Reveal delay={140}>
                <p className="max-w-[42ch] text-base leading-relaxed text-pretty text-ink-muted md:text-lg">
                  {lead}
                </p>
              </Reveal>
            ) : null}
            {aside ? <div className="mt-md">{aside}</div> : null}
          </div>
        </div>

        <Reveal variant="line" delay={200} className="mt-lg h-px bg-line-strong" />
      </div>
    </section>
  );
}

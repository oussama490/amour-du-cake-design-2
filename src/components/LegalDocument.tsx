import ContentToConfirm from "./ContentToConfirm";
import PageHero from "./PageHero";
import Reveal from "./Reveal";

export type LegalSection = {
  id: string;
  title: string;
  body: string[];
  /** Sujet dont la formulation définitive doit être validée. */
  confirm?: string;
};

type LegalDocumentProps = {
  label: string;
  title: string;
  lead: string;
  sections: LegalSection[];
};

export default function LegalDocument({
  label,
  title,
  lead,
  sections,
}: LegalDocumentProps) {
  return (
    <>
      <PageHero
        label={label}
        title={title}
        lead={lead}
        aside={
          <p className="rounded-field border border-dashed border-line-strong px-sm py-xs text-sm leading-relaxed text-ink-muted">
            Document provisional. It must be reviewed and validated before any
            publication or real data collection.
          </p>
        }
      />

      <div className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
        <div className="grid gap-xl lg:grid-cols-12 lg:gap-lg">
          <nav
            aria-label="Table of contents"
            className="lg:col-span-3 lg:sticky lg:top-28 lg:self-start"
          >
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-brand">
              Table of contents
            </p>
            <ol className="mt-md border-t border-line-hairline">
              {sections.map((section, index) => (
                <li key={section.id} className="border-b border-line-hairline">
                  <a
                    href={`#${section.id}`}
                    className="flex items-baseline gap-sm py-xs text-sm text-ink-muted transition-colors duration-(--duration-quick) ease-exit hover:text-ink-brand"
                  >
                    <span className="font-display text-xs tabular-nums text-ink-brand">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="lg:col-span-8 lg:col-start-5">
            {sections.map((section, index) => (
              <Reveal
                as="section"
                key={section.id}
                className="scroll-mt-24 border-t border-line-hairline pb-xl pt-lg first:border-t-0 first:pt-0"
              >
                <div id={section.id} className="scroll-mt-24">
                  <p className="font-display text-sm tabular-nums text-ink-brand">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-xs font-display text-[clamp(1.4rem,1.1rem+1.2vw,1.9rem)] font-light leading-tight text-ink-strong">
                    {section.title}
                  </h2>
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 24)}
                      className="mt-md max-w-reading leading-relaxed text-pretty text-ink-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.confirm ? (
                    <ContentToConfirm
                      subject={section.confirm}
                      className="mt-md max-w-reading"
                    />
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

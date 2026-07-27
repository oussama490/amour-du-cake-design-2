import type { Metadata } from "next";
import Button from "@/components/Button";
import FAQAccordion from "@/components/FAQAccordion";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { faqThemes } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Questions fréquentes sur les demandes, la personnalisation, les prix, les délais, le retrait et la livraison chez Amour du Cake.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        label="Questions fréquentes"
        title="Ce qu'il est utile de savoir avant de commander."
        lead="Certaines réponses dépendent encore d'informations à confirmer. Elles sont signalées comme telles plutôt que devinées."
      />

      <div className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
        <div className="grid gap-xl lg:grid-cols-12 lg:gap-lg">
          <nav
            aria-label="Thèmes de la FAQ"
            className="lg:col-span-3 lg:sticky lg:top-28 lg:self-start"
          >
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
              Les thèmes
            </p>
            <ul className="mt-md flex flex-wrap gap-x-md gap-y-2xs border-t border-line-hairline pt-md lg:flex-col lg:gap-0">
              {faqThemes.map((theme, index) => (
                <li key={theme.id} className="lg:border-b lg:border-line-hairline">
                  <a
                    href={`#${theme.id}`}
                    className="group flex items-baseline gap-sm py-1 text-sm text-ink-muted transition-colors duration-(--duration-quick) ease-exit hover:text-ink-brand lg:py-xs"
                  >
                    <span className="font-display text-xs tabular-nums text-ink-brand">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {theme.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-8 lg:col-start-5">
            <FAQAccordion themes={faqThemes} />

            <Reveal className="mt-2xl rounded-frame bg-surface-brand p-lg lg:p-xl">
              <h2 className="font-display text-[clamp(1.4rem,1.1rem+1.4vw,2rem)] font-light leading-tight text-ink-strong">
                Votre question n&apos;est pas là&nbsp;?
              </h2>
              <p className="mt-md max-w-reading leading-relaxed text-pretty text-ink-muted">
                Écrivez directement, ou envoyez une demande détaillée si votre
                projet est déjà défini.
              </p>
              <div className="mt-lg flex flex-wrap gap-sm">
                <Button href="/contact">Poser une question</Button>
                <Button href="/commander" variant="outline">
                  Commander
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Button from "@/components/Button";
import FAQAccordion from "@/components/FAQAccordion";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { faqThemes } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about requests, customization, pricing, timelines, pickup and delivery at Amour du Cake.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        label="Frequently asked questions"
        title="What is useful to know before ordering."
        lead="Some answers still depend on information to be confirmed. They are marked as such rather than guessed."
      />

      <div className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
        <div className="grid gap-xl lg:grid-cols-12 lg:gap-lg">
          <nav
            aria-label="FAQ topics"
            className="lg:col-span-3 lg:sticky lg:top-28 lg:self-start"
          >
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
              Topics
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
                Your question isn&apos;t listed?
              </h2>
              <p className="mt-md max-w-reading leading-relaxed text-pretty text-ink-muted">
                Write directly, or send a detailed request if your project is
                already defined.
              </p>
              <div className="mt-lg flex flex-wrap gap-sm">
                <Button href="/contact">Ask a question</Button>
                <Button href="/commander" variant="outline">
                  Order
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
}

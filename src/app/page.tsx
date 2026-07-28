import Button from "@/components/Button";
import ConditionalMobileOrderCta from "@/components/ConditionalMobileOrderCta";
import FeaturedCreations from "@/components/FeaturedCreations";
import AtelierSection, { CustomCakeIntro } from "@/components/AtelierSection";
import HeroSlider from "@/components/HeroSlider";
import ProcessSteps from "@/components/ProcessSteps";
import Reveal from "@/components/Reveal";
import { getFeaturedProducts, getPrimaryImage } from "@/data/products";

/** Do not repeat hero-adjacent pieces immediately in the featured row. */
const HERO_OVERLAP_SLUGS = new Set([
  "ourson-nuages",
  "rose-sucree-lettres-dorees",
]);

export default function Home() {
  const featured = getFeaturedProducts(8)
    .filter(
      (product) =>
        product.images.length > 0 && !HERO_OVERLAP_SLUGS.has(product.slug),
    )
    .slice(0, 4);

  const customVisual =
    featured[0] ??
    getFeaturedProducts(1).find((p) => p.images.length > 0) ??
    null;
  const customImage = customVisual ? getPrimaryImage(customVisual) : null;

  return (
    <>
      <HeroSlider />

      <section className="border-b border-line-hairline bg-surface-base">
        <div className="mx-auto max-w-wide px-sm py-md lg:px-lg">
          <ul className="grid gap-sm text-center sm:grid-cols-3">
            {[
              "Handmade in Montreal",
              "Personalized to your occasion",
              "Confirmed before you commit",
            ].map((item) => (
              <li
                key={item}
                className="border-t border-brown-border pt-sm text-sm leading-snug text-ink-strong sm:border-t-0 sm:border-l sm:border-brown-border sm:px-md sm:pt-0 first:sm:border-l-0"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FeaturedCreations products={featured} />

      {customImage ? (
        <CustomCakeIntro
          imageSrc={customImage.src}
          imageAlt={customImage.alt}
        />
      ) : null}

      <AtelierSection />

      <section
        aria-labelledby="process-heading"
        className="border-b border-line-hairline bg-surface-base"
      >
        <div className="mx-auto max-w-wide px-sm py-xl lg:px-lg lg:py-2xl">
          <div className="mx-auto mb-lg max-w-[40rem] text-center">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
              How it works
            </p>
            <h2
              id="process-heading"
              className="mt-xs font-display text-[clamp(1.5rem,1.05rem+1.5vw,2.2rem)] font-light text-ink-strong"
            >
              Three clear steps
            </h2>
            <p className="mx-auto mt-sm max-w-[46ch] text-base leading-relaxed text-ink-muted">
              A request starts the conversation. Nothing is final until Amour
              du Cake confirms the details with you.
            </p>
          </div>
          <ProcessSteps />
        </div>
      </section>

      <section
        data-surface="deep"
        data-final-cta
        className="bg-surface-deep text-ink-inverse"
        aria-labelledby="final-cta-heading"
      >
        <div className="mx-auto max-w-wide px-sm py-xl text-center lg:px-lg lg:py-2xl">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.16em] text-ink-inverse-muted">
              Ready when you are
            </p>
          </Reveal>
          <Reveal delay={60}>
            <h2
              id="final-cta-heading"
              className="mx-auto mt-md max-w-[18ch] font-display text-[clamp(1.75rem,1.15rem+2.2vw,2.75rem)] font-light leading-[1.08]"
            >
              Begin your cake request
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mx-auto mt-md max-w-[40ch] text-base text-ink-inverse-muted">
              Describe the occasion and what you have in mind. We will review
              availability, details and price before confirming.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <div className="mt-lg flex flex-wrap justify-center gap-sm">
              <Button href="/commander" variant="inverse" size="lg">
                Start my request
              </Button>
              <Button href="/creations" variant="outline-inverse" size="lg">
                Browse creations
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <ConditionalMobileOrderCta />
    </>
  );
}

import Button from "./Button";
import AtelierVideo from "./AtelierVideo";
import Reveal from "./Reveal";
import Image from "next/image";

/**
 * Inside the Atelier — portrait video beside editorial copy on desktop;
 * stacked, viewport-safe portrait on mobile.
 */
export default function AtelierSection() {
  return (
    <section
      aria-labelledby="atelier-heading"
      className="border-b border-line-hairline bg-surface-brand"
    >
      <div className="mx-auto max-w-wide px-sm py-xl lg:px-lg lg:py-2xl">
        <div className="grid items-center gap-lg lg:grid-cols-12 lg:gap-xl">
          <div className="lg:col-span-5 lg:col-start-2">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
              Inside the Atelier
            </p>
            <Reveal>
              <h2
                id="atelier-heading"
                className="mt-xs font-display text-[clamp(1.6rem,1.1rem+1.8vw,2.4rem)] font-light text-ink-strong"
              >
                Made by hand, one piece at a time
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="mt-md max-w-[42ch] text-base leading-relaxed text-ink-muted">
                From the first layers to the final finishes, every creation is
                prepared with care in Montreal — shaped around your occasion,
                colours and details.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-sm max-w-[42ch] text-sm leading-relaxed text-ink-muted">
                Watch a moment from the studio. Sound stays off; use Play or
                Pause anytime.
              </p>
            </Reveal>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:col-start-8">
            <Reveal delay={100} className="w-full">
              <AtelierVideo />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

type CustomIntroProps = {
  imageSrc: string;
  imageAlt: string;
};

/** Custom cake introduction — verified copy only, real photo. */
export function CustomCakeIntro({ imageSrc, imageAlt }: CustomIntroProps) {
  return (
    <section
      aria-labelledby="custom-heading"
      className="border-b border-line-hairline bg-surface-base"
    >
      <div className="mx-auto max-w-wide px-sm py-xl lg:px-lg lg:py-2xl">
        <div className="grid items-center gap-lg lg:grid-cols-12 lg:gap-xl">
          <div className="relative order-1 aspect-[4/5] overflow-hidden rounded-frame bg-surface-frame shadow-hairline lg:order-1 lg:col-span-5">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-contain p-md"
              loading="lazy"
            />
          </div>
          <div className="order-2 lg:col-span-6 lg:col-start-7">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
              Custom cakes
            </p>
            <h2
              id="custom-heading"
              className="mt-xs font-display text-[clamp(1.6rem,1.1rem+1.8vw,2.4rem)] font-light text-ink-strong"
            >
              Tell us about your moment
            </h2>
            <p className="mt-md max-w-[44ch] text-base leading-relaxed text-ink-muted">
              Colours, size, message and décor are discussed with you. You can
              start from a creation you like, or describe a fully custom idea —
              and attach an inspiration image in your request.
            </p>
            <p className="mt-sm max-w-[44ch] text-sm leading-relaxed text-ink-muted">
              Sending a request opens the conversation. Price and availability
              are confirmed before anything is finalized.
            </p>
            <div className="mt-lg flex flex-wrap gap-sm" data-float-cta-hide>
              <Button href="/sur-mesure">Explore custom cakes</Button>
              <Button href="/commander" variant="outline">
                Start a request
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Button from "@/components/Button";
import HandmadeVideo from "@/components/HandmadeVideo";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Custom",
  description:
    "How a fully custom cake is built at Amour du Cake: your choices, inspiration image, request review and confirmation.",
};

const chapters = [
  {
    number: "01",
    title: "What you choose",
    body: [
      "The occasion sets the tone: a child's birthday and a wedding call for very different pieces. From there come the colours, size, message and décor style.",
      "Nothing is imposed. If you only have a feeling or a colour in mind, that's enough to begin.",
    ],
  },
  {
    number: "02",
    title: "The role of an image",
    body: [
      "An inspiration image is often worth more than a long text. It shows a mood, a palette, a texture, a silhouette.",
      "It may come from social media, a family photo or a creation already made by Amour du Cake.",
    ],
  },
  {
    number: "03",
    title: "Inspiration is not reproduction",
    body: [
      "An image guides the work; it does not copy it. Every piece is made by hand: proportions, materials and finishes are reinterpreted.",
      "The result echoes your reference in spirit, not pixel for pixel. That's also what makes it unique.",
    ],
  },
  {
    number: "04",
    title: "Reviewing the request",
    body: [
      "Once the request is sent, it is read in full: the occasion, date, approximate guest count, desired décor and overall feasibility.",
      "This step exists precisely to avoid promises that cannot be kept.",
    ],
  },
  {
    number: "05",
    title: "Confirmation",
    body: [
      "Price and availability are shared after this review, never before. Until Amour du Cake replies, no date is reserved.",
      "You remain free at that point: the request commits you to nothing.",
    ],
  },
  {
    number: "06",
    title: "Pickup or delivery",
    body: [
      "You indicate your preference in the form. Exact arrangements are settled together once the creation is confirmed.",
    ],
  },
];

export default function SurMesurePage() {
  return (
    <>
      <PageHero
        label="Custom cakes"
        title={
          <>
            An idea, a date,
            <br className="hidden sm:block" /> and everything builds from there.
          </>
        }
        lead="Custom is not a complicated option: it's simply how every piece is thought through. Here's how it works, step by step."
        aside={
          <Button href="/commander" size="lg">
            Start my request
          </Button>
        }
      />

      <div className="mx-auto max-w-wide px-sm py-xl lg:px-lg lg:py-2xl">
        <ol className="flex flex-col gap-xl lg:gap-2xl">
          {chapters.map((chapter, index) => {
            const isOffset = index % 2 === 1;

            return (
              <li key={chapter.number}>
                <Reveal
                  variant="line"
                  className="h-px w-full bg-line-strong"
                />

                <div className="mt-md grid gap-md lg:grid-cols-12 lg:items-start">
                  <Reveal
                    className={
                      isOffset
                        ? "lg:col-span-4 lg:col-start-9 lg:row-start-1"
                        : "lg:col-span-4"
                    }
                  >
                    <span className="block font-display text-[clamp(2rem,1.6rem+1.6vw,3rem)] font-light leading-none tabular-nums text-ink-brand">
                      {chapter.number}
                    </span>
                    <h2 className="mt-xs font-display text-[clamp(1.4rem,1.15rem+1.2vw,2rem)] font-light leading-tight text-balance text-ink-strong">
                      {chapter.title}
                    </h2>
                  </Reveal>

                  <Reveal
                    delay={100}
                    className={
                      isOffset
                        ? "lg:col-span-6 lg:col-start-2 lg:row-start-1"
                        : "lg:col-span-6 lg:col-start-7"
                    }
                  >
                    {chapter.body.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 24)}
                        className="mt-sm max-w-reading text-base leading-relaxed text-pretty text-ink-muted first:mt-0"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </Reveal>
                </div>

                {index === 2 ? (
                  <Reveal delay={140} className="mt-lg">
                    <HandmadeVideo />
                    <p className="mt-sm text-sm leading-relaxed text-ink-muted">
                      In the studio: the hand guides every finish — your
                      reference inspires; it is not copied.
                    </p>
                  </Reveal>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>

      <section data-surface="deep" className="bg-surface-deep text-ink-inverse">
        <div className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
          <div className="grid gap-lg lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="font-display text-[clamp(1.8rem,1.2rem+2.8vw,3.2rem)] font-light leading-[1.08] text-balance">
                Describe your idea. The rest is a conversation.
              </p>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
              <Button href="/commander" variant="inverse" size="lg">
                Order now
              </Button>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

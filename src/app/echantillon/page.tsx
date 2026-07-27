import type { Metadata } from "next";
import CakeCard from "@/components/CakeCard";
import { cakes } from "@/data/cakes";
import SampleEditorialSection from "./_components/SampleEditorialSection";
import SampleHero from "./_components/SampleHero";
import SampleOrderFormStart from "./_components/SampleOrderFormStart";

export const metadata: Metadata = {
  title: "Sample (internal archive)",
  description:
    "First art-direction sample, kept as a working reference. Replaced by the full site.",
  robots: { index: false, follow: false },
};

export default function EchantillonPage() {
  return (
    <>
      <div className="border-b border-line-hairline bg-surface-deep px-sm py-md text-ink-inverse lg:px-lg">
        <div className="mx-auto max-w-editorial">
          <h1 className="font-display text-xl font-light">
            Sample — internal archive
          </h1>
          <p className="mt-xs max-w-reading text-sm leading-relaxed text-ink-inverse-muted">
            This first draft helped validate colour and typography tokens. It is
            kept as a working reference and is not indexed. The live site is on
            the other pages.
          </p>
        </div>
      </div>

      <SampleHero />

      <section className="bg-surface-base">
        <div className="mx-auto max-w-editorial px-sm py-lg md:px-lg md:py-xl">
          <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.4rem)] font-light leading-[1.1] text-ink-strong">
            A few creations.
          </h2>
          <div className="mt-md grid max-w-[940px] gap-md sm:grid-cols-2 md:grid-cols-3">
            {cakes.slice(0, 3).map((cake) => (
              <CakeCard
                key={cake.slug}
                cake={cake}
                sizes="(min-width: 768px) 30vw, (min-width: 640px) 46vw, 100vw"
              />
            ))}
          </div>
        </div>
      </section>

      <SampleEditorialSection />
      <SampleOrderFormStart />
    </>
  );
}

import Image from "next/image";
import Button from "@/components/Button";

export default function SampleHero() {
  return (
    <section className="bg-surface-base">
      <div className="mx-auto grid max-w-editorial items-center gap-md px-sm py-md md:grid-cols-12 md:gap-lg md:px-lg md:py-xl">
        <div className="order-1 md:order-2 md:col-span-6">
          <figure className="rounded-frame bg-surface-mat p-xs shadow-hairline md:p-sm">
            <div className="relative h-[30svh] w-full bg-surface-frame md:aspect-square md:h-auto">
              <Image
                src="/images/cakes/cake-02.webp"
                alt="Rectangular lilac cake with sculpted piping and fresh flowers."
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-contain"
              />
            </div>
          </figure>
        </div>

        <div className="order-2 md:order-1 md:col-span-6">
          <p className="mb-sm inline-block rounded-field border border-dashed border-ink-brand px-xs py-1 text-[11px] uppercase tracking-[0.14em] text-ink-brand">
            Placeholder content to replace
          </p>

          <p className="text-[13px] uppercase tracking-[0.18em] text-ink-brand">
            Custom bakery — Montreal
          </p>

          <h2 className="mt-sm font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-light leading-[1.06] text-ink-strong">
            Every cake
            <br />
            is made by hand.
          </h2>

          <p className="mt-sm max-w-[48ch] text-base leading-relaxed text-ink-muted">
            Introductory copy to write with the client. No timeline, price,
            flavour or service commitment is shown until those details are
            confirmed.
          </p>

          <div className="mt-md flex flex-wrap items-center gap-sm">
            <Button href="/commander" size="lg">
              Order a cake
            </Button>
            <Button href="/creations" variant="outline">
              View creations
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

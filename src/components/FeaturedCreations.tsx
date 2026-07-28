"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useId,
  useRef,
  useSyncExternalStore,
} from "react";
import {
  getPrimaryImage,
  getProductCategory,
  type Product,
} from "@/data/products";
import Button from "./Button";

type FeaturedCreationsProps = {
  products: Product[];
};

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotion() {
  return false;
}

/**
 * Homepage featured creations — only products with real photos.
 * Manual scroll / arrows; no uncontrolled autoplay.
 */
export default function FeaturedCreations({ products }: FeaturedCreationsProps) {
  const items = products.filter((p) => p.images.length > 0).slice(0, 4);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const labelId = useId();
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );

  const scrollByCard = useCallback((direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.querySelector<HTMLElement>("[data-featured-card]");
    const amount = (card?.offsetWidth ?? 280) + 16;
    scroller.scrollBy({
      left: direction * amount,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [reducedMotion]);

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby={labelId}
      className="border-b border-line-hairline bg-surface-base"
    >
      <div className="mx-auto max-w-wide px-sm py-xl lg:px-lg lg:py-2xl">
        <div
          className="mb-md flex flex-wrap items-end justify-between gap-md"
          data-float-cta-band
        >
          <div className="max-w-[40rem]">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
              Featured
            </p>
            <h2
              id={labelId}
              className="mt-xs font-display text-[clamp(1.5rem,1.05rem+1.5vw,2.2rem)] font-light text-ink-strong"
            >
              Creations made by hand
            </h2>
            <p className="mt-sm max-w-[46ch] text-base leading-relaxed text-ink-muted">
              A few pieces from the atelier. Each one can become a starting
              point for your own cake.
            </p>
          </div>
          <div className="flex items-center gap-xs" data-float-cta-hide>
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              className="inline-flex size-11 items-center justify-center rounded-frame border border-line-strong text-ink-brand"
              aria-label="Previous creations"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              className="inline-flex size-11 items-center justify-center rounded-frame border border-line-strong text-ink-brand"
              aria-label="Next creations"
            >
              →
            </button>
          </div>
        </div>

        <ul
          ref={scrollerRef}
          data-float-cta-band
          className="flex snap-x snap-mandatory gap-sm overflow-x-auto pb-xs [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((product) => {
            const image = getPrimaryImage(product);
            const category = getProductCategory(product);

            return (
              <li
                key={product.id}
                data-featured-card
                className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]"
              >
                <article className="flex h-full flex-col">
                  <Link
                    href={`/creations/${product.slug}`}
                    className="relative block aspect-[4/5] overflow-hidden rounded-frame bg-surface-frame shadow-hairline"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, 80vw"
                      className="object-contain p-sm"
                      style={{
                        objectPosition:
                          image.positionDesktop ??
                          image.positionMobile ??
                          "50% 50%",
                      }}
                      loading="lazy"
                    />
                  </Link>
                  <div className="mt-sm flex flex-1 flex-col">
                    {category ? (
                      <p className="text-xs uppercase tracking-[0.14em] text-ink-muted">
                        {category.name}
                      </p>
                    ) : null}
                    <h3 className="mt-2xs font-display text-xl font-light leading-snug text-ink-strong">
                      <Link
                        href={`/creations/${product.slug}`}
                        className="hover:text-ink-brand"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-xs line-clamp-2 text-sm leading-relaxed text-ink-muted">
                      {product.shortDescription}
                    </p>
                    <p className="mt-xs text-sm text-ink-brand">Price on request</p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <div className="mt-lg" data-float-cta-hide>
          <Button href="/creations" variant="outline">
            Browse all creations
          </Button>
        </div>
      </div>
    </section>
  );
}

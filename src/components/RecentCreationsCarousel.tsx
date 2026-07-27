"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  getPrimaryImage,
  getProductCategory,
  type Product,
} from "@/data/products";

type RecentCreationsCarouselProps = {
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
 * Créations récentes : ~3 cartes desktop, 1 + peek mobile,
 * autoplay lent, pause hover/interaction.
 */
export default function RecentCreationsCarousel({
  products,
}: RecentCreationsCarouselProps) {
  const items = products.slice(0, 5);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);
  const interacted = useRef(false);
  const labelId = useId();
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );

  const scrollByCard = useCallback((direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.querySelector<HTMLElement>("[data-recent-card]");
    const amount = (card?.offsetWidth ?? 280) + 16;
    const max = scroller.scrollWidth - scroller.clientWidth;
    let next = scroller.scrollLeft + direction * amount;
    if (next > max + 8) next = 0;
    if (next < -8) next = max;
    scroller.scrollTo({ left: next, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (reducedMotion || paused || interacted.current || items.length < 2) {
      return;
    }
    const id = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      scrollByCard(1);
    }, 6000);
    return () => window.clearInterval(id);
  }, [reducedMotion, paused, items.length, scrollByCard]);

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby={labelId}
      className="border-b border-line-hairline bg-surface-base"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        if (!interacted.current) setPaused(false);
      }}
    >
      <div className="mx-auto max-w-[1320px] px-sm py-xl lg:px-lg lg:py-2xl">
        <div className="mb-md flex flex-wrap items-end justify-between gap-md">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
              En vitrine
            </p>
            <h2
              id={labelId}
              className="mt-xs font-display text-[clamp(1.5rem,1.05rem+1.5vw,2.2rem)] font-light text-ink-strong"
            >
              Créations récentes
            </h2>
          </div>
          <div className="hidden items-center gap-xs md:flex">
            <button
              type="button"
              onClick={() => {
                interacted.current = true;
                setPaused(true);
                scrollByCard(-1);
              }}
              className="inline-flex size-11 items-center justify-center rounded-frame border border-line-strong text-ink-brand"
              aria-label="Créations précédentes"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => {
                interacted.current = true;
                setPaused(true);
                scrollByCard(1);
              }}
              className="inline-flex size-11 items-center justify-center rounded-frame border border-line-strong text-ink-brand"
              aria-label="Créations suivantes"
            >
              →
            </button>
          </div>
        </div>

        <ul
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-sm overflow-x-auto pb-sm [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((product) => {
            const image = getPrimaryImage(product);
            const category = getProductCategory(product);
            const price =
              typeof product.startingPrice === "number"
                ? `À partir de ${product.startingPrice} $`
                : "Prix sur demande";

            return (
              <li
                key={product.id}
                data-recent-card
                className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]"
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-frame border border-line-hairline bg-surface-brand">
                  <Link
                    href={`/creations/${product.slug}`}
                    className="relative block aspect-[4/5] max-h-[340px] overflow-hidden bg-surface-frame"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, 80vw"
                      className="object-cover transition-transform duration-(--duration-settled) ease-exit motion-safe:group-hover:scale-[1.03]"
                      style={{
                        objectPosition:
                          image.positionDesktop ??
                          image.positionMobile ??
                          "50% 42%",
                      }}
                      loading="lazy"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-md">
                    {category ? (
                      <p className="text-xs uppercase tracking-[0.14em] text-ink-brand">
                        {category.name}
                      </p>
                    ) : null}
                    <h3 className="mt-xs font-display text-xl font-light leading-snug text-ink-strong">
                      <Link href={`/creations/${product.slug}`}>
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-xs line-clamp-2 text-sm leading-relaxed text-ink-muted">
                      {product.shortDescription}
                    </p>
                    <p className="mt-xs text-sm font-medium text-ink-brand">
                      {price}
                    </p>
                    <div className="mt-md flex flex-wrap gap-sm">
                      <Link
                        href={`/creations/${product.slug}`}
                        className="inline-flex min-h-11 items-center rounded-frame border border-line-strong px-md text-sm font-medium text-ink-strong transition-colors hover:border-ink-brand hover:text-ink-brand"
                      >
                        Voir les détails
                      </Link>
                      <Link
                        href={`/commander?creation=${product.slug}`}
                        className="inline-flex min-h-11 items-center rounded-frame bg-ink-brand px-md text-sm font-medium text-ink-inverse transition-colors hover:bg-ink-strong"
                      >
                        Personnaliser
                      </Link>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <p className="mt-md text-center">
          <Link
            href="/creations"
            className="text-sm text-ink-brand underline-offset-4 hover:underline"
          >
            Voir tout le catalogue →
          </Link>
        </p>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useId, useRef } from "react";
import type { Category } from "@/data/categories";

type CategoryCarouselProps = {
  categories: Array<Category & { image: string; productCount: number }>;
  activeSlug?: string;
};

/**
 * Carrousel horizontal de catégories — swipe mobile, flèches desktop.
 * Pas d’autoplay. Les noms wrap sur 2 lignes (jamais tronqués).
 */
export default function CategoryCarousel({
  categories,
  activeSlug,
}: CategoryCarouselProps) {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const labelId = useId();

  const scrollByCard = useCallback((direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.querySelector<HTMLElement>("[data-category-card]");
    const amount = (card?.offsetWidth ?? 200) + 16;
    scroller.scrollBy({ left: direction * amount, behavior: "smooth" });
  }, []);

  if (categories.length === 0) return null;

  return (
    <section aria-labelledby={labelId} className="relative">
      <div className="mb-md flex items-end justify-between gap-md">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
            Catalogue
          </p>
          <h2
            id={labelId}
            className="mt-xs font-display text-[clamp(1.6rem,1.1rem+1.8vw,2.4rem)] font-light text-ink-strong"
          >
            Our categories
          </h2>
        </div>
        <div className="hidden items-center gap-xs md:flex">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous categories"
            className="inline-flex size-11 items-center justify-center rounded-frame border border-line-strong text-ink-brand transition-colors duration-(--duration-quick) ease-exit hover:bg-accent-blush"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next categories"
            className="inline-flex size-11 items-center justify-center rounded-frame border border-line-strong text-ink-brand transition-colors duration-(--duration-quick) ease-exit hover:bg-accent-blush"
          >
            →
          </button>
        </div>
      </div>

      <ul
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-sm overflow-x-auto pb-sm [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((category) => {
          const isActive = activeSlug === category.slug;
          const hasCover = Boolean(category.image);
          const href = `/creations?category=${category.slug}`;

          return (
            <li
              key={category.id}
              data-category-card
              className="w-[42%] shrink-0 snap-start sm:w-[30%] md:w-[22%] lg:w-[18%]"
            >
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`group flex h-full flex-col rounded-frame border p-xs transition-colors duration-(--duration-settled) ease-exit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-brand ${
                  isActive
                    ? "border-ink-brand bg-surface-brand"
                    : "border-line-hairline bg-surface-mat hover:border-ink-brand"
                }`}
              >
                <span className="relative aspect-square w-full overflow-hidden rounded-field bg-surface-frame">
                  {hasCover ? (
                    <Image
                      src={category.image}
                      alt={category.alt}
                      fill
                      sizes="(min-width: 1024px) 16vw, 40vw"
                      className="object-cover transition-transform duration-(--duration-settled) ease-exit motion-safe:group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  ) : (
                    <span className="absolute inset-0 flex flex-col items-center justify-center gap-xs px-xs text-center">
                      <span className="font-display text-2xl font-light text-ink-brand">
                        {category.name.slice(0, 1)}
                      </span>
                      <span className="text-xs leading-snug text-ink-muted">
                        Photos coming soon
                      </span>
                    </span>
                  )}
                </span>
                <span className="mt-sm px-2xs pb-2xs">
                  <span className="block text-center font-display text-base font-light leading-snug text-balance text-ink-strong">
                    {category.name}
                  </span>
                  {category.productCount > 0 ? (
                    <span className="mt-1 block text-center text-xs text-ink-muted">
                      {category.productCount} creation
                      {category.productCount > 1 ? "s" : ""}
                    </span>
                  ) : (
                    <span className="mt-1 block text-center text-xs text-ink-muted">
                      Coming soon
                    </span>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

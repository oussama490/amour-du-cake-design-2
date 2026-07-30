"use client";

import Image from "next/image";
import Link from "next/link";
import { useId } from "react";
import type { Category } from "@/data/categories";

type CategoryCarouselProps = {
  categories: Array<Category & { image: string; productCount: number }>;
  activeSlug?: string;
};

/**
 * Category filter for the catalogue — only categories with real product photos.
 * Empty categories are omitted (no “Photos coming soon” placeholders).
 */
export default function CategoryCarousel({
  categories,
  activeSlug,
}: CategoryCarouselProps) {
  const labelId = useId();
  const browsable = categories.filter(
    (category) => category.productCount > 0 && Boolean(category.image),
  );

  if (browsable.length === 0) return null;

  /* With a single published category, chips add noise — URL deep-links still work. */
  if (browsable.length === 1 && !activeSlug) return null;

  return (
    <section aria-labelledby={labelId} className="relative">
      <div className="mb-md">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
          Browse
        </p>
        <h2
          id={labelId}
          className="mt-xs font-display text-[clamp(1.45rem,1.05rem+1.4vw,2rem)] font-light text-ink-strong"
        >
          Categories
        </h2>
      </div>

      <ul className="flex flex-wrap gap-sm">
        <li>
          <Link
            href="/creations"
            aria-current={!activeSlug ? "page" : undefined}
            className={`inline-flex min-h-11 items-center gap-sm rounded-frame border px-sm py-xs transition-colors duration-(--duration-quick) ease-exit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-brand ${
              !activeSlug
                ? "border-ink-brand bg-surface-brand text-ink-strong"
                : "border-line-hairline bg-surface-mat text-ink-muted hover:border-ink-brand hover:text-ink-brand"
            }`}
          >
            <span className="text-sm font-medium tracking-[0.04em]">All</span>
          </Link>
        </li>
        {browsable.map((category) => {
          const isActive = activeSlug === category.slug;
          return (
            <li key={category.id}>
              <Link
                href={`/creations?category=${category.slug}`}
                aria-current={isActive ? "page" : undefined}
                className={`group inline-flex min-h-11 items-center gap-sm rounded-frame border px-sm py-xs transition-colors duration-(--duration-quick) ease-exit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-brand ${
                  isActive
                    ? "border-ink-brand bg-surface-brand text-ink-strong"
                    : "border-line-hairline bg-surface-mat text-ink-muted hover:border-ink-brand hover:text-ink-brand"
                }`}
              >
                <span className="relative size-9 shrink-0 overflow-hidden rounded-field bg-surface-frame">
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    sizes="36px"
                    className="object-cover"
                    loading="lazy"
                  />
                </span>
                <span className="pr-2xs text-sm font-medium tracking-[0.04em]">
                  {category.name}
                  <span className="ml-xs text-xs font-normal text-ink-muted">
                    ({category.productCount})
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

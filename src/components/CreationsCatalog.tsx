"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import CategoryCarousel from "@/components/CategoryCarousel";
import ProductCard from "@/components/ProductCard";
import { getCategoryBySlug } from "@/data/categories";
import {
  getCategoriesWithCovers,
  occasionFilters,
  products,
  type OccasionTag,
  type Product,
} from "@/data/products";

type CreationsCatalogProps = {
  initialCategory?: string;
};

function hasUsablePhotography(product: Product) {
  return product.images.length > 0 && Boolean(product.images[0]?.src);
}

export default function CreationsCatalog({
  initialCategory,
}: CreationsCatalogProps) {
  const searchParams = useSearchParams();
  const categorySlug =
    initialCategory ?? searchParams.get("category") ?? undefined;
  const activeCategory = categorySlug
    ? getCategoryBySlug(categorySlug)
    : undefined;

  const [occasion, setOccasion] = useState<OccasionTag | "toutes">("toutes");
  const categories = getCategoriesWithCovers();

  const visible = useMemo(() => {
    let list: Product[] = products;
    if (activeCategory) {
      list = list.filter(
        (product) => product.categoryId === activeCategory.id,
      );
    }
    if (occasion !== "toutes") {
      list = list.filter((product) => product.occasionTags.includes(occasion));
    }
    return list;
  }, [activeCategory, occasion]);

  const withPhotos = visible.filter(hasUsablePhotography);
  const withoutPhotos = visible.filter((p) => !hasUsablePhotography(p));

  return (
    <div>
      <CategoryCarousel
        categories={categories}
        activeSlug={activeCategory?.slug}
      />

      {activeCategory ? (
        <div className="mt-xl border-t border-line-hairline pt-lg">
          <p className="text-xs uppercase tracking-[0.14em] text-ink-brand">
            Category
          </p>
          <h2 className="mt-xs font-display text-2xl font-light text-ink-strong">
            {activeCategory.name}
          </h2>
          <p className="mt-xs max-w-[48ch] text-base leading-relaxed text-ink-muted">
            {activeCategory.description}
          </p>
        </div>
      ) : null}

      <div
        role="group"
        aria-label="Filter by occasion"
        className={`${activeCategory ? "mt-lg" : "mt-xl"} flex flex-wrap gap-sm`}
      >
        {occasionFilters.map((item) => {
          const selected = occasion === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setOccasion(item.id)}
              className={`min-h-11 rounded-frame px-md text-sm font-medium tracking-[0.04em] transition-colors duration-(--duration-quick) ease-exit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-brand ${
                selected
                  ? "bg-ink-brand text-ink-inverse"
                  : "border border-line-strong text-ink-strong hover:border-ink-brand hover:text-ink-brand"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <p className="mt-md text-sm text-ink-muted" aria-live="polite">
        {visible.length === 0
          ? "No creations match this filter."
          : `${visible.length} creation${visible.length > 1 ? "s" : ""}`}
      </p>

      {withPhotos.length > 0 ? (
        <ul className="mt-xl grid gap-xl sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 xl:gap-x-lg xl:gap-y-2xl">
          {withPhotos.map((product, index) => (
            <li key={product.id}>
              <ProductCard
                product={product}
                index={index}
                sizes="(min-width: 1280px) 30vw, (min-width: 640px) 46vw, 100vw"
                priority={index < 2}
              />
            </li>
          ))}
        </ul>
      ) : null}

      {withoutPhotos.length > 0 ? (
        <ul className="mt-xl grid gap-md border-t border-line-hairline pt-xl sm:grid-cols-2">
          {withoutPhotos.map((product) => {
            const category = categories.find(
              (c) => c.id === product.categoryId,
            );
            return (
              <li key={product.id}>
                <article className="flex h-full flex-col justify-between gap-sm border-b border-line-hairline pb-md">
                  {category ? (
                    <p className="text-xs uppercase tracking-[0.14em] text-ink-brand">
                      {category.name}
                    </p>
                  ) : null}
                  <h3 className="font-display text-xl font-light text-ink-strong">
                    <Link
                      href={`/creations/${product.slug}`}
                      className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-brand"
                    >
                      {product.name}
                    </Link>
                  </h3>
                  {product.shortDescription ? (
                    <p className="max-w-[42ch] text-base leading-relaxed text-ink-muted">
                      {product.shortDescription}
                    </p>
                  ) : null}
                  <Link
                    href={`/creations/${product.slug}`}
                    className="inline-flex min-h-11 w-fit items-center text-sm font-medium tracking-[0.04em] text-ink-brand underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-brand"
                  >
                    View details
                  </Link>
                </article>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

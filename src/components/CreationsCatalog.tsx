"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import CategoryCarousel from "@/components/CategoryCarousel";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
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

  return (
    <div>
      <CategoryCarousel
        categories={categories}
        activeSlug={activeCategory?.slug}
      />

      {activeCategory ? (
        <div className="mt-xl rounded-frame border border-line-hairline bg-surface-brand px-md py-md">
          <p className="text-xs uppercase tracking-[0.14em] text-ink-brand">
            Catégorie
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
        aria-label="Filtrer par occasion"
        className="mt-xl flex flex-wrap gap-sm"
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
          ? activeCategory
            ? "Aucune création publiée dans cette catégorie pour le moment. Les photographies seront ajoutées dès qu’elles seront disponibles."
            : "Aucune création pour ce filtre."
          : `${visible.length} création${visible.length > 1 ? "s" : ""}`}
      </p>

      <ul className="mt-xl grid gap-xl sm:grid-cols-2 xl:grid-cols-3 xl:gap-lg">
        {visible.map((product, index) => (
          <Reveal as="li" key={product.id} delay={(index % 3) * 80}>
            <ProductCard
              product={product}
              index={index}
              sizes="(min-width: 1280px) 30vw, (min-width: 640px) 46vw, 100vw"
              priority={index === 0}
            />
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

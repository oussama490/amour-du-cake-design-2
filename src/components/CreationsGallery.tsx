"use client";

import { useMemo, useState } from "react";
import type { CakeFilter } from "@/data/cakes";
import { cakeFilters, type Product } from "@/data/cakes";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

type CreationsGalleryProps = {
  cakes: Product[];
};

/** @deprecated Préférer `CreationsCatalog`. Conservé pour compatibilité. */
export default function CreationsGallery({ cakes }: CreationsGalleryProps) {
  const [filter, setFilter] = useState<CakeFilter>("toutes");

  const visible = useMemo(() => {
    if (filter === "toutes") return cakes;
    return cakes.filter((cake) => cake.occasionTags.includes(filter));
  }, [cakes, filter]);

  return (
    <div>
      <div
        role="group"
        aria-label="Filtrer les créations"
        className="flex flex-wrap gap-sm"
      >
        {cakeFilters.map((item) => {
          const selected = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(item.id)}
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

      <ul className="mt-xl grid gap-xl sm:grid-cols-2 xl:grid-cols-3 xl:gap-lg">
        {visible.map((cake, index) => (
          <Reveal as="li" key={cake.slug} delay={(index % 3) * 80}>
            <ProductCard
              product={cake}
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

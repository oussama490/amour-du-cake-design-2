import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

type CakeGalleryProps = {
  cakes: Product[];
  regular?: boolean;
};

export default function CakeGallery({
  cakes,
  regular = true,
}: CakeGalleryProps) {
  return (
    <ul
      className={
        regular
          ? "grid gap-xl sm:grid-cols-2 xl:grid-cols-3 xl:gap-lg"
          : "grid gap-xl sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-md lg:gap-y-2xl"
      }
    >
      {cakes.map((cake, index) => (
        <Reveal
          as="li"
          key={cake.slug}
          delay={(index % 3) * 80}
          className={regular ? undefined : "lg:col-span-4"}
        >
          <ProductCard
            product={cake}
            index={index}
            sizes="(min-width: 1280px) 30vw, (min-width: 640px) 46vw, 100vw"
            priority={index === 0}
          />
        </Reveal>
      ))}
    </ul>
  );
}

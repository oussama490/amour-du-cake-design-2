import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";

/** Compatibilité avec les imports existants de CakeCard. */
export default function CakeCard({
  cake,
  ...rest
}: {
  cake: Product;
  sizes: string;
  index?: number;
  priority?: boolean;
  showOrderCta?: boolean;
}) {
  return <ProductCard product={cake} {...rest} />;
}

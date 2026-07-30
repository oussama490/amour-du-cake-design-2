import Link from "next/link";
import {
  getPrimaryImage,
  getProductCategory,
  type Product,
} from "@/data/products";
import PhotoFrame from "./PhotoFrame";

type ProductCardProps = {
  product: Product;
  sizes: string;
  index?: number;
  priority?: boolean;
  showOrderCta?: boolean;
};

function hasUsablePhotography(product: Product) {
  return product.images.length > 0 && Boolean(product.images[0]?.src);
}

/**
 * Catalogue / related card — image-led portfolio entry, not an e-commerce tile.
 * Price only when verified; no empty image frames or invented availability.
 */
export default function ProductCard({
  product,
  sizes,
  index,
  priority = false,
  showOrderCta = true,
}: ProductCardProps) {
  const hasPhoto = hasUsablePhotography(product);
  const image = hasPhoto ? getPrimaryImage(product) : null;
  const category = getProductCategory(product);
  const detailHref = `/creations/${product.slug}`;
  const requestHref = `/commander?creation=${product.slug}`;
  const priceLabel =
    typeof product.startingPrice === "number"
      ? `From ${product.startingPrice} $`
      : null;

  return (
    <article className="group flex h-full flex-col">
      {image ? (
        <Link
          href={detailHref}
          className="block rounded-frame focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-brand"
        >
          <PhotoFrame
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={sizes}
            priority={priority}
            mat="thin"
            ratio={product.imageRatio}
            fit={product.imageFit}
            positionDesktop={image.positionDesktop}
            positionMobile={image.positionMobile}
            className="transition-colors duration-(--duration-settled) ease-exit group-hover:bg-accent-blush"
            imageClassName="transition-transform duration-(--duration-settled) ease-exit motion-safe:group-hover:scale-[1.015]"
          />
        </Link>
      ) : null}

      <div className={`${image ? "mt-sm" : ""} flex flex-1 flex-col`}>
        {category ? (
          <p className="text-xs uppercase tracking-[0.14em] text-ink-brand">
            {category.name}
          </p>
        ) : null}

        <div className="mt-xs flex items-baseline gap-sm">
          {index !== undefined ? (
            <span className="font-display text-sm tabular-nums text-ink-muted">
              {String(index + 1).padStart(2, "0")}
            </span>
          ) : null}

          <div className="min-w-0">
            <h3 className="font-display text-xl font-light leading-snug text-ink-strong md:text-[1.35rem]">
              <Link
                href={detailHref}
                className="relative inline rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-brand"
              >
                {product.name}
              </Link>
            </h3>
            {product.shortDescription ? (
              <p className="mt-xs max-w-[42ch] text-base leading-relaxed text-ink-muted">
                {product.shortDescription}
              </p>
            ) : null}
            {priceLabel ? (
              <p className="mt-xs text-sm font-medium tracking-[0.04em] text-ink-brand">
                {priceLabel}
              </p>
            ) : null}
          </div>
        </div>

        {showOrderCta ? (
          <div className="mt-md flex flex-wrap gap-sm">
            <Link
              href={detailHref}
              className="inline-flex min-h-11 items-center justify-center rounded-frame border border-line-strong px-md text-sm font-medium tracking-[0.04em] text-ink-strong transition-colors duration-(--duration-quick) ease-exit hover:border-ink-brand hover:text-ink-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-brand"
            >
              View details
            </Link>
            <Link
              href={requestHref}
              className="inline-flex min-h-11 items-center justify-center rounded-frame bg-pink px-md text-sm font-medium tracking-[0.04em] text-ink-strong transition-[background-color,transform] duration-(--duration-settled) ease-exit hover:-translate-y-px hover:bg-pink-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-brand"
            >
              Request this cake
            </Link>
          </div>
        ) : null}
      </div>
    </article>
  );
}

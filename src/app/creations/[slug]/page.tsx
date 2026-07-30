import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import EditorialLabel from "@/components/EditorialLabel";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import { confirmedContact } from "@/data/site";
import {
  customisableAspects,
  getProductBySlug,
  getProductCategory,
  getRelatedProducts,
  products,
} from "@/data/products";

type CreationPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: CreationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Creation not found" };
  }

  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function CreationPage({ params }: CreationPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = getProductCategory(product);
  const related = getRelatedProducts(slug, 3).filter(
    (item) => item.images.length > 0,
  );
  const priceLabel =
    typeof product.startingPrice === "number"
      ? `From ${product.startingPrice} $`
      : null;
  const hasContact =
    Boolean(confirmedContact.email) || Boolean(confirmedContact.phone);
  const hasGallery = product.images.length > 0;
  const requestHref = `/commander?creation=${product.slug}`;

  return (
    <>
      <article className="bg-surface-base px-sm py-md sm:px-[18px] lg:py-lg">
        <div
          className={`mx-auto grid w-full max-w-[1240px] items-start gap-[clamp(24px,3vw,44px)] ${
            hasGallery
              ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
              : "lg:grid-cols-1 lg:max-w-editorial"
          }`}
        >
          {hasGallery ? (
            <div className="min-w-0 lg:sticky lg:top-20 lg:self-start">
              <ProductGallery product={product} />
            </div>
          ) : null}

          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
              <ol className="flex flex-wrap items-center gap-xs">
                <li>
                  <Link
                    href="/creations"
                    className="hover:text-ink-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-brand"
                  >
                    Creations
                  </Link>
                </li>
                {category ? (
                  <>
                    <li aria-hidden="true">/</li>
                    <li>
                      <Link
                        href={`/creations?category=${category.slug}`}
                        className="hover:text-ink-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-brand"
                      >
                        {category.name}
                      </Link>
                    </li>
                  </>
                ) : null}
                <li aria-hidden="true">/</li>
                <li className="text-ink-strong">{product.name}</li>
              </ol>
            </nav>

            <div className="mt-sm">
              {category ? (
                <EditorialLabel>{category.name}</EditorialLabel>
              ) : (
                <EditorialLabel>Creation</EditorialLabel>
              )}
            </div>

            <h1 className="mt-sm max-w-[22ch] font-display text-[clamp(1.85rem,1.25rem+2.2vw,2.6rem)] font-light leading-[1.08] tracking-[-0.01em] text-balance text-ink-strong">
              {product.name}
            </h1>

            {priceLabel ? (
              <p className="mt-xs text-sm font-medium tracking-[0.04em] text-ink-brand">
                {priceLabel}
              </p>
            ) : null}

            <div className="mt-sm h-px bg-line-strong" />

            <p className="mt-sm text-base leading-relaxed text-pretty text-ink-muted whitespace-pre-line">
              {product.description}
            </p>

            <p className="mt-sm text-sm leading-relaxed text-ink-muted">
              Every creation is made by hand. Slight variations may appear
              depending on size, colours and personalized elements. Sending a
              request starts a conversation — nothing is confirmed until we
              agree together.
            </p>

            <div className="mt-md flex flex-wrap gap-sm" data-float-cta-hide>
              <Button href={requestHref} size="lg">
                Request this cake
              </Button>
              <Button href="/creations" variant="outline" size="lg">
                Back to catalogue
              </Button>
              {hasContact ? (
                <Button href="/contact" variant="ghost" size="lg">
                  Ask a question
                </Button>
              ) : null}
            </div>

            {product.visibleDetails.length > 0 ? (
              <>
                <h2 className="mt-lg text-xs font-medium uppercase tracking-[0.14em] text-ink-strong">
                  What the photo shows
                </h2>
                <ul className="mt-xs flex flex-wrap gap-xs">
                  {product.visibleDetails.map((detail) => (
                    <li
                      key={detail}
                      className="rounded-field border border-line-strong px-xs py-1 text-sm text-ink-muted"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <h2 className="mt-md text-xs font-medium uppercase tracking-[0.14em] text-ink-strong">
              What you can customize
            </h2>
            <ul className="mt-xs flex flex-col border-t border-line-hairline">
              {customisableAspects.map((aspect) => (
                <li
                  key={aspect}
                  className="border-b border-line-hairline py-xs text-sm text-ink-muted"
                >
                  {aspect}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      {related.length > 0 ? (
        <section className="border-t border-line-hairline bg-surface-base">
          <div className="mx-auto max-w-[1280px] px-sm py-xl sm:px-[18px] lg:py-2xl">
            <h2 className="font-display text-[clamp(1.5rem,1.1rem+1.5vw,2.2rem)] font-light text-ink-strong">
              More from the atelier
            </h2>
            <ul className="mt-lg grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.id}>
                  <ProductCard
                    product={item}
                    sizes="(min-width: 1024px) 30vw, 46vw"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section data-surface="deep" className="bg-surface-deep text-ink-inverse">
        <div className="mx-auto max-w-[1280px] px-sm py-xl text-center sm:px-[18px]">
          <p className="font-display text-[clamp(1.6rem,1.15rem+2vw,2.4rem)] font-light">
            Looking for something else?
          </p>
          <div className="mt-md flex flex-wrap justify-center gap-sm">
            <Button href="/creations" variant="outline-inverse" size="lg">
              Back to catalogue
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

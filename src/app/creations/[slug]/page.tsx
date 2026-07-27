import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import ContentToConfirm from "@/components/ContentToConfirm";
import EditorialLabel from "@/components/EditorialLabel";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import Reveal from "@/components/Reveal";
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
    return { title: "Création introuvable" };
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
  const related = getRelatedProducts(slug, 3);
  const priceLabel =
    typeof product.startingPrice === "number"
      ? `À partir de ${product.startingPrice} $`
      : "Prix sur demande";
  const hasContact =
    Boolean(confirmedContact.email) || Boolean(confirmedContact.phone);

  return (
    <>
      <article className="bg-surface-base px-sm py-md sm:px-[18px] lg:py-lg">
        <div
          className="mx-auto grid w-full max-w-[1240px] items-start gap-[clamp(24px,3vw,44px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
        >
          <div className="min-w-0">
            <ProductGallery product={product} />
          </div>

          <div className="min-w-0 lg:sticky lg:top-20">
            <nav aria-label="Fil d'Ariane" className="text-sm text-ink-muted">
              <ol className="flex flex-wrap items-center gap-xs">
                <li>
                  <Link href="/" className="hover:text-ink-brand">
                    Accueil
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/creations" className="hover:text-ink-brand">
                    Créations
                  </Link>
                </li>
                {category ? (
                  <>
                    <li aria-hidden="true">/</li>
                    <li>
                      <Link
                        href={`/creations?category=${category.slug}`}
                        className="hover:text-ink-brand"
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
                <EditorialLabel>Création</EditorialLabel>
              )}
            </div>

            <h1 className="mt-sm max-w-[22ch] font-display text-[clamp(1.85rem,1.25rem+2.2vw,2.6rem)] font-light leading-[1.08] tracking-[-0.01em] text-balance text-ink-strong">
              {product.name}
            </h1>

            <p className="mt-xs text-sm font-medium tracking-[0.04em] text-ink-brand">
              {priceLabel}
            </p>

            <div className="mt-sm h-px bg-line-strong" />

            <p className="mt-sm text-base leading-relaxed text-pretty text-ink-muted whitespace-pre-line">
              {product.description}
            </p>

            <h2 className="mt-sm text-xs font-medium uppercase tracking-[0.14em] text-ink-strong">
              Ce que montre la photographie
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

            <h2 className="mt-sm text-xs font-medium uppercase tracking-[0.14em] text-ink-strong">
              Ce qui se personnalise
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

            <p className="mt-sm rounded-frame border border-line-strong bg-surface-brand px-md py-sm text-sm leading-relaxed text-ink-muted">
              Chaque création est réalisée à la main. De légères variations
              peuvent apparaître selon le format, les couleurs et les éléments
              personnalisés.
            </p>

            <ContentToConfirm
              subject="Saveurs, formats et nombre de parts"
              className="mt-sm"
            />

            <div className="mt-md flex flex-wrap gap-sm">
              <Button href={`/commander?creation=${product.slug}`} size="lg">
                Personnaliser cette création
              </Button>
              {hasContact ? (
                <Button href="/contact" variant="outline" size="lg">
                  Poser une question
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 ? (
        <section className="border-t border-line-hairline bg-surface-base">
          <div className="mx-auto max-w-[1280px] px-sm py-xl sm:px-[18px] lg:py-2xl">
            <h2 className="font-display text-[clamp(1.5rem,1.1rem+1.5vw,2.2rem)] font-light text-ink-strong">
              Vous aimerez peut-être
            </h2>
            <ul className="mt-lg grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal as="li" key={item.id} delay={index * 80}>
                  <ProductCard
                    product={item}
                    sizes="(min-width: 1024px) 30vw, 46vw"
                  />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section data-surface="deep" className="bg-surface-deep text-ink-inverse">
        <div className="mx-auto max-w-[1280px] px-sm py-xl text-center sm:px-[18px]">
          <p className="font-display text-[clamp(1.6rem,1.15rem+2vw,2.4rem)] font-light">
            Envie de partir de cette création ?
          </p>
          <div className="mt-md flex flex-wrap justify-center gap-sm">
            <Button
              href={`/commander?creation=${product.slug}`}
              variant="inverse"
              size="lg"
            >
              Personnaliser cette création
            </Button>
            <Button href="/creations" variant="outline-inverse" size="lg">
              Retour au catalogue
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

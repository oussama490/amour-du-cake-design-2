import Button from "@/components/Button";
import CategoryCarousel from "@/components/CategoryCarousel";
import EditorialLabel from "@/components/EditorialLabel";
import HandmadeVideo from "@/components/HandmadeVideo";
import HeroSlider from "@/components/HeroSlider";
import ProcessSteps from "@/components/ProcessSteps";
import RecentCreationsCarousel from "@/components/RecentCreationsCarousel";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import StickyOrderBar from "@/components/StickyOrderBar";
import TestimonialsSection from "@/components/TestimonialsSection";
import {
  getCategoriesWithCovers,
  getFeaturedProducts,
} from "@/data/products";
import Link from "next/link";

/** Ne pas répéter immédiatement les créations du hero (Mom, Baby Boy). */
const HERO_OVERLAP_SLUGS = new Set([
  "ourson-nuages",
  "rose-sucree-lettres-dorees",
]);

export default function Home() {
  const recent = getFeaturedProducts(8)
    .filter((product) => !HERO_OVERLAP_SLUGS.has(product.slug))
    .slice(0, 5);
  const categories = getCategoriesWithCovers();

  return (
    <>
      <HeroSlider />

      <section className="border-b border-line-hairline bg-surface-brand">
        <div className="mx-auto max-w-[1320px] px-sm py-md lg:px-lg">
          <ul className="grid gap-sm text-center sm:grid-cols-3">
            {[
              "Fait à la main, une pièce à la fois",
              "Personnalisation complète",
              "Prix et disponibilité confirmés avant engagement",
            ].map((item) => (
              <li
                key={item}
                className="border-t border-ink-brand/15 pt-sm text-sm leading-snug text-ink-strong sm:border-t-0 sm:border-l sm:border-ink-brand/15 sm:px-md sm:pt-0 first:sm:border-l-0"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-sm py-xl lg:px-lg lg:py-2xl">
        <CategoryCarousel categories={categories} />
      </section>

      <RecentCreationsCarousel products={recent} />

      <TestimonialsSection />

      <section className="border-y border-line-hairline bg-surface-brand">
        <div className="mx-auto max-w-[1320px] px-sm py-xl lg:px-lg lg:py-2xl">
          <div className="grid gap-lg lg:grid-cols-12 lg:items-start">
            <SectionHeading
              label="Comment commander"
              number="01"
              title="Trois étapes, sans mauvaise surprise."
              lead="Une demande ouvre l'échange. Rien n'est arrêté avant la confirmation d'Amour du Cake."
              className="lg:col-span-5"
            />
            <div className="lg:col-span-6 lg:col-start-7">
              <ProcessSteps />
              <div className="mt-lg flex flex-wrap gap-sm">
                <Button href="/commander" size="lg">
                  Commencer ma demande
                </Button>
                <Button href="/faq" variant="outline" size="lg">
                  Lire la FAQ
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-base">
        <div className="mx-auto max-w-[1320px] px-sm py-xl lg:px-lg lg:py-2xl">
          <div className="mx-auto mb-lg max-w-[40rem] text-center">
            <EditorialLabel number="02" className="justify-center">
              Notre atelier
            </EditorialLabel>
            <Reveal delay={80}>
              <h2 className="mt-md font-display text-[clamp(1.75rem,1.15rem+2vw,2.6rem)] font-light text-ink-strong">
                Fait à la main, avec attention
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mx-auto mt-md max-w-[46ch] text-base leading-relaxed text-ink-muted">
                Chaque création est préparée avec soin, des premières couches
                jusqu&apos;aux dernières finitions.
              </p>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <HandmadeVideo />
          </Reveal>
          <Reveal delay={200} className="mt-lg flex justify-center">
            <Button href="/commander" size="lg">
              Créer mon gâteau
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line-hairline bg-surface-brand">
        <div className="mx-auto max-w-[1320px] px-sm py-xl lg:px-lg">
          <div className="flex flex-wrap items-end justify-between gap-md">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-ink-brand">
                Questions
              </p>
              <h2 className="mt-xs font-display text-2xl font-light text-ink-strong">
                Avant d&apos;envoyer votre demande
              </h2>
            </div>
            <Link
              href="/faq"
              className="text-sm text-ink-brand underline-offset-4 hover:underline"
            >
              Toutes les questions →
            </Link>
          </div>
          <ul className="mt-lg grid gap-md md:grid-cols-3">
            {[
              {
                q: "Ma demande est-elle une commande ?",
                a: "Non. Elle ouvre l'échange. Prix et disponibilité sont confirmés ensuite.",
              },
              {
                q: "Puis-je personnaliser une création ?",
                a: "Oui. Couleurs, format, message et décor se discutent au cas par cas.",
              },
              {
                q: "Le paiement se fait-il en ligne ?",
                a: "Pas encore sur ce site. Les modalités se règlent après confirmation.",
              },
            ].map((item) => (
              <li
                key={item.q}
                className="rounded-frame border border-line-hairline bg-surface-base p-md"
              >
                <h3 className="font-display text-lg font-light text-ink-strong">
                  {item.q}
                </h3>
                <p className="mt-xs text-sm leading-relaxed text-ink-muted">
                  {item.a}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-surface="deep" className="bg-surface-deep text-ink-inverse">
        <div className="mx-auto max-w-[1320px] px-sm py-xl text-center lg:px-lg lg:py-2xl">
          <Reveal>
            <EditorialLabel tone="inverse" className="justify-center">
              Prêt à commencer
            </EditorialLabel>
          </Reveal>
          <Reveal delay={80}>
            <p className="mx-auto mt-md max-w-[18ch] font-display text-[clamp(1.9rem,1.2rem+2.8vw,3rem)] font-light leading-[1.05]">
              Décrivez votre gâteau idéal.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-md max-w-[40ch] text-base text-ink-inverse-muted">
              Votre demande ne constitue pas encore une confirmation. Nous
              vérifierons la disponibilité, les détails et le prix final avant
              de vous contacter.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-lg flex flex-wrap justify-center gap-sm">
              <Button href="/commander" variant="inverse" size="lg">
                Commander maintenant
              </Button>
              <Button href="/creations" variant="outline-inverse" size="lg">
                Voir les créations
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="h-16 lg:hidden" aria-hidden="true" />
      <StickyOrderBar />
    </>
  );
}

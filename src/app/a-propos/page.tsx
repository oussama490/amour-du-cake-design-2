import type { Metadata } from "next";
import Button from "@/components/Button";
import ContentToConfirm from "@/components/ContentToConfirm";
import EditorialLabel from "@/components/EditorialLabel";
import Reveal from "@/components/Reveal";
import { siteCity, siteName } from "@/data/site";

export const metadata: Metadata = {
  title: "À propos",
  description: `${siteName} est une activité artisanale de gâteaux personnalisés faits maison à ${siteCity}.`,
};

export default function AProposPage() {
  return (
    <>
      <section className="border-b border-line-hairline bg-surface-brand">
        <div className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
          <Reveal>
            <EditorialLabel>À propos</EditorialLabel>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-md max-w-[18ch] font-display text-[clamp(2.4rem,1.4rem+5vw,5rem)] font-light leading-[0.98] tracking-[-0.02em] text-balance text-ink-strong">
              Une pâtisserie <em className="italic text-ink-brand">à taille humaine</em>.
            </h1>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
        <div className="grid gap-xl lg:grid-cols-12 lg:gap-lg">
          <Reveal className="lg:col-span-5">
            <p className="font-display text-[clamp(1.4rem,1.1rem+1.4vw,2rem)] font-light leading-[1.25] text-balance text-ink-strong">
              Amour du Cake est une activité artisanale de {siteCity} :
              des gâteaux personnalisés, faits maison, une pièce à la fois.
            </p>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={100}>
              <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
                L&apos;approche
              </h2>
              <p className="mt-md max-w-reading leading-relaxed text-pretty text-ink-muted">
                Ici, rien ne sort d&apos;une chaîne. Chaque commande est
                préparée séparément, décorée à la main et terminée juste avant
                d&apos;être remise. C&apos;est plus lent qu&apos;une production
                en série, et c&apos;est volontaire.
              </p>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-xl h-px w-full bg-line-strong" />
              <h2 className="mt-lg text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
                Pourquoi la personnalisation compte
              </h2>
              <p className="mt-md max-w-reading leading-relaxed text-pretty text-ink-muted">
                Un gâteau arrive rarement seul : il y a une occasion derrière,
                des gens, parfois une couleur ou un mot qui compte plus que le
                reste. C&apos;est pour cette raison que la demande commence par
                des questions plutôt que par un catalogue.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-xl h-px w-full bg-line-strong" />
              <h2 className="mt-lg text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
                Ancrée à {siteCity}
              </h2>
              <p className="mt-md max-w-reading leading-relaxed text-pretty text-ink-muted">
                L&apos;activité est basée à {siteCity} et les commandes
                s&apos;organisent en retrait ou en livraison, selon ce qui
                convient le mieux.
              </p>
              <ContentToConfirm
                subject="Secteur desservi et lieu de retrait"
                className="mt-md max-w-reading"
              />
            </Reveal>
          </div>
        </div>
      </div>

      <section className="border-y border-line-hairline bg-surface-brand">
        <div className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
          <div className="grid gap-xl lg:grid-cols-12 lg:gap-lg">
            <Reveal className="lg:col-span-5">
              {/* Emplacement réservé : la photographie de la fondatrice ou de
                  l'atelier viendra ici, au même format que les cadres du site. */}
              <div className="flex aspect-[3/4] flex-col items-center justify-center gap-md rounded-frame border border-dashed border-line-strong bg-surface-mat p-lg text-center">
                <span className="text-xs uppercase tracking-[0.2em] text-ink-brand">
                  Emplacement photographie
                </span>
                <p className="max-w-[28ch] text-sm leading-relaxed text-ink-muted">
                  Portrait de la fondatrice ou vue de l&apos;atelier, à fournir.
                </p>
              </div>
            </Reveal>

            <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
              <Reveal delay={120}>
                <EditorialLabel number="—">Son récit</EditorialLabel>
                <h2 className="mt-md font-display text-[clamp(1.6rem,1.2rem+2vw,2.6rem)] font-light leading-tight text-balance text-ink-strong">
                  Cette page attend encore l&apos;essentiel : ses mots.
                </h2>
                <p className="mt-md max-w-reading leading-relaxed text-pretty text-ink-muted">
                  Le parcours, les débuts, ce qui a donné envie de faire ce
                  métier : cette partie sera écrite avec la fondatrice, pas à sa
                  place. L&apos;espace est prêt à l&apos;accueillir.
                </p>
                <ContentToConfirm
                  subject="Récit de la fondatrice et année de début"
                  className="mt-md max-w-reading"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
        <div className="flex flex-wrap items-center justify-between gap-lg">
          <Reveal>
            <p className="max-w-[24ch] font-display text-[clamp(1.6rem,1.2rem+2vw,2.6rem)] font-light leading-tight text-balance text-ink-strong">
              Une occasion en tête&nbsp;?
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="flex flex-wrap gap-sm">
              <Button href="/commander" size="lg">
                Commencer ma demande
              </Button>
              <Button href="/creations" variant="outline" size="lg">
                Voir les créations
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Button from "@/components/Button";
import HandmadeVideo from "@/components/HandmadeVideo";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Sur mesure",
  description:
    "Comment se construit un gâteau entièrement personnalisé chez Amour du Cake : vos choix, l'image d'inspiration, l'étude de la demande et la confirmation.",
};

const chapters = [
  {
    number: "01",
    title: "Ce que vous choisissez",
    body: [
      "L'occasion donne le ton : un anniversaire d'enfant et un mariage n'appellent pas la même pièce. À partir de là se décident les couleurs, le format, le message à écrire et le style du décor.",
      "Rien n'est imposé. Si vous n'avez qu'une intuition ou une couleur en tête, cela suffit pour commencer.",
    ],
  },
  {
    number: "02",
    title: "Le rôle d'une image",
    body: [
      "Une image d'inspiration vaut souvent mieux qu'un long texte. Elle montre une ambiance, une palette, une texture, une silhouette.",
      "Elle peut venir d'un réseau social, d'une photographie de famille ou d'une création déjà réalisée par Amour du Cake.",
    ],
  },
  {
    number: "03",
    title: "Inspiration n'est pas reproduction",
    body: [
      "Une image guide le travail, elle ne le décalque pas. Chaque pièce est faite à la main : les proportions, les matières et les finitions sont réinterprétées.",
      "Le résultat ressemble à votre référence dans l'esprit, pas au pixel près. C'est aussi ce qui le rend unique.",
    ],
  },
  {
    number: "04",
    title: "L'étude de la demande",
    body: [
      "Une fois la demande envoyée, elle est lue en entier : l'occasion, la date, le nombre approximatif de personnes, le décor souhaité et la faisabilité de l'ensemble.",
      "Cette étape existe précisément pour éviter les promesses qui ne tiennent pas.",
    ],
  },
  {
    number: "05",
    title: "La confirmation",
    body: [
      "Le prix et la disponibilité sont communiqués après cette étude, jamais avant. Tant qu'Amour du Cake ne vous a pas répondu, aucune date n'est réservée.",
      "Vous restez libre à ce moment-là : la demande n'engage à rien.",
    ],
  },
  {
    number: "06",
    title: "Retrait ou livraison",
    body: [
      "Vous indiquez votre préférence dans le formulaire. Les modalités exactes se règlent ensemble une fois la création confirmée.",
    ],
  },
];

export default function SurMesurePage() {
  return (
    <>
      <PageHero
        label="Le sur-mesure"
        title={
          <>
            Une idée, une date,
            <br className="hidden sm:block" /> et tout se construit ensuite.
          </>
        }
        lead="Le sur-mesure n'est pas une option compliquée : c'est simplement la façon dont chaque pièce est pensée. Voici comment cela se passe, étape par étape."
        aside={
          <Button href="/commander" size="lg">
            Commencer ma demande
          </Button>
        }
      />

      <div className="mx-auto max-w-wide px-sm py-xl lg:px-lg lg:py-2xl">
        <ol className="flex flex-col gap-xl lg:gap-2xl">
          {chapters.map((chapter, index) => {
            const isOffset = index % 2 === 1;

            return (
              <li key={chapter.number}>
                <Reveal
                  variant="line"
                  className="h-px w-full bg-line-strong"
                />

                <div className="mt-md grid gap-md lg:grid-cols-12 lg:items-start">
                  <Reveal
                    className={
                      isOffset
                        ? "lg:col-span-4 lg:col-start-9 lg:row-start-1"
                        : "lg:col-span-4"
                    }
                  >
                    <span className="block font-display text-[clamp(2rem,1.6rem+1.6vw,3rem)] font-light leading-none tabular-nums text-ink-brand">
                      {chapter.number}
                    </span>
                    <h2 className="mt-xs font-display text-[clamp(1.4rem,1.15rem+1.2vw,2rem)] font-light leading-tight text-balance text-ink-strong">
                      {chapter.title}
                    </h2>
                  </Reveal>

                  <Reveal
                    delay={100}
                    className={
                      isOffset
                        ? "lg:col-span-6 lg:col-start-2 lg:row-start-1"
                        : "lg:col-span-6 lg:col-start-7"
                    }
                  >
                    {chapter.body.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 24)}
                        className="mt-sm max-w-reading text-base leading-relaxed text-pretty text-ink-muted first:mt-0"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </Reveal>
                </div>

                {index === 2 ? (
                  <Reveal delay={140} className="mt-lg">
                    <HandmadeVideo />
                    <p className="mt-sm text-sm leading-relaxed text-ink-muted">
                      Dans l&apos;atelier : le geste guide chaque finition —
                      votre référence inspire, elle ne se copie pas.
                    </p>
                  </Reveal>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>

      <section data-surface="deep" className="bg-surface-deep text-ink-inverse">
        <div className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
          <div className="grid gap-lg lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="font-display text-[clamp(1.8rem,1.2rem+2.8vw,3.2rem)] font-light leading-[1.08] text-balance">
                Décrivez votre idée. Le reste se discute.
              </p>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
              <Button href="/commander" variant="inverse" size="lg">
                Commander maintenant
              </Button>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

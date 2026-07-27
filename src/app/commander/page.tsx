import type { Metadata } from "next";
import OrderStepper from "@/components/OrderStepper";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Commander",
  description:
    "Décrivez votre projet de gâteau personnalisé : occasion, couleurs, message, date et réception. Amour du Cake revient vers vous après vérification.",
};

type CommanderPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function CommanderPage({
  searchParams,
}: CommanderPageProps) {
  const params = await searchParams;
  const creation = params.creation;
  const initialCreationSlug = Array.isArray(creation) ? creation[0] : creation;

  return (
    <>
      <PageHero
        label="La demande"
        title={
          <>
            Votre gâteau commence
            <br className="hidden sm:block" /> ici — une question à la fois.
          </>
        }
        lead="Quelques minutes suffisent. Vos réponses sont sauvegardées dans votre navigateur. Rien n'est envoyé tant que vous n'avez pas confirmé la dernière étape."
      />

      <section className="mx-auto max-w-wide px-sm py-xl lg:px-lg lg:py-2xl">
        <OrderStepper initialCreationSlug={initialCreationSlug} />
      </section>
    </>
  );
}

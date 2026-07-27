import type { Metadata } from "next";
import { Suspense } from "react";
import OrderStepper from "@/components/OrderStepper";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Commander",
  description:
    "Décrivez votre projet de gâteau personnalisé : occasion, couleurs, message, date et réception. Amour du Cake revient vers vous après vérification.",
};

export default function CommanderPage() {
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
        <Suspense fallback={<p className="text-ink-muted">Chargement…</p>}>
          <OrderStepper />
        </Suspense>
      </section>
    </>
  );
}

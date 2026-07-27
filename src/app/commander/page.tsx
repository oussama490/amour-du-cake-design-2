import type { Metadata } from "next";
import { Suspense } from "react";
import OrderStepper from "@/components/OrderStepper";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Order",
  description:
    "Describe your custom cake project: occasion, colours, message, date and pickup or delivery. Amour du Cake will get back to you after review.",
};

export default function CommanderPage() {
  return (
    <>
      <PageHero
        label="Your request"
        title={
          <>
            Your cake starts
            <br className="hidden sm:block" /> here — one question at a time.
          </>
        }
        lead="A few minutes is enough. Your answers are saved in your browser. Nothing is sent until you confirm the final step."
      />

      <section className="mx-auto max-w-wide px-sm py-xl lg:px-lg lg:py-2xl">
        <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
          <OrderStepper />
        </Suspense>
      </section>
    </>
  );
}

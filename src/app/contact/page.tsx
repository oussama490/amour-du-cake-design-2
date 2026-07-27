import type { Metadata } from "next";
import Button from "@/components/Button";
import ContactForm from "@/components/ContactForm";
import ContentToConfirm from "@/components/ContentToConfirm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { confirmedContact, siteCity } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact Amour du Cake, custom bakery in ${siteCity}. Detailed requests go through the order form.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title="A quick question?"
        lead="For a full project — occasion, date, colours, inspiration image — the order form is better suited: it asks the right questions in the right order."
        aside={
          <Button href="/commander" variant="outline">
            Go to the order form
          </Button>
        }
      />

      <div className="mx-auto max-w-wide px-sm py-2xl lg:px-lg lg:py-3xl">
        <div className="grid gap-xl lg:grid-cols-12 lg:gap-lg">
          <div className="lg:col-span-4">
            <Reveal>
              <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
                Contact details
              </h2>

              <dl className="mt-md border-t border-line-hairline">
                <div className="border-b border-line-hairline py-md">
                  <dt className="text-xs uppercase tracking-[0.16em] text-ink-muted">
                    Instagram
                  </dt>
                  <dd className="mt-xs">
                    {confirmedContact.instagram ? (
                      <a
                        href={confirmedContact.instagram}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-ink-brand underline-offset-4 hover:underline"
                      >
                        View account
                      </a>
                    ) : (
                      <ContentToConfirm />
                    )}
                  </dd>
                </div>

                <div className="border-b border-line-hairline py-md">
                  <dt className="text-xs uppercase tracking-[0.16em] text-ink-muted">
                    Email
                  </dt>
                  <dd className="mt-xs">
                    {confirmedContact.email ? (
                      <a
                        href={`mailto:${confirmedContact.email}`}
                        className="text-ink-brand underline-offset-4 hover:underline"
                      >
                        {confirmedContact.email}
                      </a>
                    ) : (
                      <ContentToConfirm />
                    )}
                  </dd>
                </div>

                <div className="border-b border-line-hairline py-md">
                  <dt className="text-xs uppercase tracking-[0.16em] text-ink-muted">
                    Phone
                  </dt>
                  <dd className="mt-xs">
                    {confirmedContact.phone ? (
                      <a
                        href={`tel:${confirmedContact.phone}`}
                        className="text-ink-brand underline-offset-4 hover:underline"
                      >
                        {confirmedContact.phone}
                      </a>
                    ) : (
                      <ContentToConfirm />
                    )}
                  </dd>
                </div>

                <div className="border-b border-line-hairline py-md">
                  <dt className="text-xs uppercase tracking-[0.16em] text-ink-muted">
                    City
                  </dt>
                  <dd className="mt-xs text-sm text-ink-strong">{siteCity}</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal delay={120}>
              <h2 className="font-display text-[clamp(1.5rem,1.2rem+1.4vw,2.1rem)] font-light leading-tight text-ink-strong">
                Send a message
              </h2>
              <div className="mt-md h-px w-full bg-line-strong" />
              <div className="mt-lg">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
}

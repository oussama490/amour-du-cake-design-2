import { getPublishedTestimonials } from "@/data/testimonials";

/**
 * Affiche les avis uniquement s’ils sont réels et publiés.
 * Sinon : rien (pas de faux témoignages).
 */
export default function TestimonialsSection() {
  const items = getPublishedTestimonials().slice(0, 6);
  if (items.length === 0) return null;

  return (
    <section className="border-y border-line-hairline bg-surface-brand">
      <div className="mx-auto max-w-[1320px] px-sm py-xl lg:px-lg lg:py-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
          Témoignages
        </p>
        <h2 className="mt-xs font-display text-[clamp(1.6rem,1.1rem+1.6vw,2.4rem)] font-light text-ink-strong">
          Vos mots, notre plus belle récompense
        </h2>
        <ul className="mt-xl grid gap-md md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="rounded-frame border border-line-hairline bg-surface-base p-md"
            >
              <blockquote className="text-base leading-relaxed text-ink-muted">
                « {item.quote} »
              </blockquote>
              <p className="mt-md text-sm font-medium text-ink-strong">
                {item.author}
                {item.occasion ? (
                  <span className="font-normal text-ink-muted">
                    {" "}
                    · {item.occasion}
                  </span>
                ) : null}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

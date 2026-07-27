const steps = [
  {
    number: "01",
    title: "La demande",
    body: "Description du déroulement à rédiger avec la cliente.",
  },
  {
    number: "02",
    title: "Le dessin",
    body: "Description du déroulement à rédiger avec la cliente.",
  },
  {
    number: "03",
    title: "La remise",
    body: "Description du déroulement à rédiger avec la cliente.",
  },
];

export default function SampleEditorialSection() {
  return (
    <section className="bg-surface-brand">
      <div className="mx-auto max-w-editorial px-sm py-lg md:px-lg md:py-xl">
        <p className="mb-sm inline-block rounded-field border border-dashed border-ink-brand px-xs py-1 text-[11px] uppercase tracking-[0.14em] text-ink-brand">
          Contenu provisoire à remplacer
        </p>

        <div className="md:grid md:grid-cols-12 md:gap-lg">
          <div className="md:col-span-5">
            <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.4rem)] font-light leading-[1.1] text-ink-strong">
              Le sur-mesure,
              <br />
              étape par étape.
            </h2>
            <p className="mt-sm max-w-[44ch] text-base leading-relaxed text-ink-muted">
              Paragraphe éditorial à écrire. Aucun délai ni tarif n&apos;est
              annoncé ici tant que les informations réelles ne sont pas
              fournies.
            </p>
          </div>

          <ol className="mt-md md:col-span-7 md:mt-0">
            {steps.map((step) => (
              <li
                key={step.number}
                className="flex gap-md border-t border-line-hairline py-sm last:border-b"
              >
                <span className="font-display text-sm text-ink-brand">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-display text-base font-normal text-ink-strong">
                    {step.title}
                  </h3>
                  <p className="max-w-[52ch] text-sm leading-relaxed text-ink-muted">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

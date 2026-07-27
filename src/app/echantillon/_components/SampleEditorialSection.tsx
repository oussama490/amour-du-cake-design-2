const steps = [
  {
    number: "01",
    title: "The request",
    body: "Process description to write with the client.",
  },
  {
    number: "02",
    title: "The design",
    body: "Process description to write with the client.",
  },
  {
    number: "03",
    title: "Delivery",
    body: "Process description to write with the client.",
  },
];

export default function SampleEditorialSection() {
  return (
    <section className="bg-surface-brand">
      <div className="mx-auto max-w-editorial px-sm py-lg md:px-lg md:py-xl">
        <p className="mb-sm inline-block rounded-field border border-dashed border-ink-brand px-xs py-1 text-[11px] uppercase tracking-[0.14em] text-ink-brand">
          Placeholder content to replace
        </p>

        <div className="md:grid md:grid-cols-12 md:gap-lg">
          <div className="md:col-span-5">
            <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.4rem)] font-light leading-[1.1] text-ink-strong">
              Custom cakes,
              <br />
              step by step.
            </h2>
            <p className="mt-sm max-w-[44ch] text-base leading-relaxed text-ink-muted">
              Editorial paragraph to write. No timeline or pricing is announced
              here until real information is provided.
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

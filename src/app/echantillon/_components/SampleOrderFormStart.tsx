import Button from "@/components/Button";
import { fieldClasses, labelClasses, textareaClasses } from "@/components/formStyles";

export default function SampleOrderFormStart() {
  return (
    <section className="bg-surface-base">
      <div className="mx-auto max-w-editorial px-sm py-lg md:px-lg md:py-xl">
        <p className="mb-sm inline-block rounded-field border border-dashed border-ink-brand px-xs py-1 text-[11px] uppercase tracking-[0.14em] text-ink-brand">
          Contenu provisoire à remplacer
        </p>

        <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.4rem)] font-light leading-[1.1] text-ink-strong">
          Décrivez votre idée.
        </h2>

        <p className="mt-sm max-w-[52ch] text-base leading-relaxed text-ink-muted">
          Début du formulaire de commande. Aperçu visuel uniquement : aucune
          donnée n&apos;est envoyée, collectée ni enregistrée à cette étape.
        </p>

        <div className="mt-md flex max-w-[440px] flex-col gap-md">
          <div>
            <label htmlFor="sample-occasion" className={labelClasses}>
              Occasion
            </label>
            <input
              id="sample-occasion"
              name="sample-occasion"
              type="text"
              autoComplete="off"
              className={fieldClasses}
            />
          </div>

          <div>
            <label htmlFor="sample-date" className={labelClasses}>
              Date souhaitée
            </label>
            <input
              id="sample-date"
              name="sample-date"
              type="date"
              className={fieldClasses}
            />
          </div>

          <div>
            <label htmlFor="sample-idee" className={labelClasses}>
              Votre idée
            </label>
            <textarea
              id="sample-idee"
              name="sample-idee"
              rows={4}
              className={textareaClasses}
            />
          </div>

          <div>
            <Button href="/commander">Aller au vrai formulaire</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

import { hybridPaymentOutline } from "@/data/payment";
import EditorialLabel from "./EditorialLabel";

type PaymentProcessNoteProps = {
  tone?: "light" | "deep";
  className?: string;
};

/**
 * Explication rassurante du futur parcours hybride demande → confirmation →
 * lien de paiement. Aucun prix ni moyen de paiement n'est annoncé.
 */
export default function PaymentProcessNote({
  tone = "light",
  className = "",
}: PaymentProcessNoteProps) {
  const isDeep = tone === "deep";

  return (
    <aside
      className={`rounded-frame border p-md lg:p-lg ${
        isDeep
          ? "border-line-inverse bg-surface-deep/40 text-ink-inverse"
          : "border-line-strong bg-surface-brand"
      } ${className}`}
    >
      <EditorialLabel tone={isDeep ? "inverse" : "brand"}>
        {hybridPaymentOutline.title}
      </EditorialLabel>

      <p
        className={`mt-sm max-w-reading text-base leading-relaxed text-pretty ${
          isDeep ? "text-ink-inverse-muted" : "text-ink-muted"
        }`}
      >
        {hybridPaymentOutline.lead}
      </p>

      <ul className="mt-md flex flex-col gap-md border-t border-line-hairline pt-md">
        {hybridPaymentOutline.points.map((point) => (
          <li key={point.title}>
            <h3
              className={`font-display text-lg font-light ${
                isDeep ? "text-ink-inverse" : "text-ink-strong"
              }`}
            >
              {point.title}
            </h3>
            <p
              className={`mt-2xs max-w-reading text-sm leading-relaxed text-pretty ${
                isDeep ? "text-ink-inverse-muted" : "text-ink-muted"
              }`}
            >
              {point.body}
            </p>
          </li>
        ))}
      </ul>

      <p
        className={`mt-md border-t border-dashed pt-md text-sm leading-relaxed ${
          isDeep
            ? "border-line-inverse text-ink-inverse-muted"
            : "border-line-strong text-ink-muted"
        }`}
      >
        {hybridPaymentOutline.disclaimer}
      </p>
    </aside>
  );
}

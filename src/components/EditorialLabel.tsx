import type { ReactNode } from "react";

type EditorialLabelProps = {
  children: ReactNode;
  /** Numérotation éditoriale affichée avant le libellé. */
  number?: string;
  tone?: "brand" | "muted" | "inverse";
  className?: string;
};

const tones = {
  brand: "text-ink-brand",
  muted: "text-ink-muted",
  inverse: "text-ink-inverse-muted",
} as const;

export default function EditorialLabel({
  children,
  number,
  tone = "brand",
  className = "",
}: EditorialLabelProps) {
  return (
    <p
      className={`flex items-center gap-xs text-xs font-medium uppercase tracking-[0.16em] ${tones[tone]} ${className}`}
    >
      {number ? (
        <>
          <span className="font-display text-sm tracking-[0.08em] tabular-nums">
            {number}
          </span>
          <span aria-hidden="true" className="h-px w-lg bg-current opacity-40" />
        </>
      ) : null}
      <span>{children}</span>
    </p>
  );
}

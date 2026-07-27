const MESSAGE = "Information to confirm with the client before publication.";

type ContentToConfirmProps = {
  /** Précise de quelle information il s'agit, sans jamais en inventer la valeur. */
  subject?: string;
  tone?: "light" | "deep";
  className?: string;
};

export default function ContentToConfirm({
  subject,
  tone = "light",
  className = "",
}: ContentToConfirmProps) {
  const toneClasses =
    tone === "deep"
      ? "border-line-inverse text-ink-inverse-muted"
      : "border-line-strong text-ink-muted";

  return (
    <p
      className={`flex flex-col gap-2xs rounded-field border border-dashed px-sm py-xs text-sm leading-relaxed ${toneClasses} ${className}`}
    >
      {subject ? (
        <span className="text-xs font-medium uppercase tracking-[0.14em]">
          {subject}
        </span>
      ) : null}
      <span>{MESSAGE}</span>
    </p>
  );
}

import type { ReactNode } from "react";
import EditorialLabel from "./EditorialLabel";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  title: ReactNode;
  label?: ReactNode;
  number?: string;
  lead?: ReactNode;
  tone?: "light" | "deep";
  size?: "section" | "page";
  /** Filet qui se dessine sous le titre. */
  rule?: boolean;
  id?: string;
  className?: string;
};

const titleSizes = {
  section: "text-[clamp(1.75rem,1.1rem+2.6vw,2.9rem)]",
  page: "text-[clamp(2.1rem,1.2rem+4vw,4rem)]",
} as const;

export default function SectionHeading({
  title,
  label,
  number,
  lead,
  tone = "light",
  size = "section",
  rule = true,
  id,
  className = "",
}: SectionHeadingProps) {
  const isDeep = tone === "deep";

  return (
    <div className={className}>
      {label ? (
        <Reveal>
          <EditorialLabel number={number} tone={isDeep ? "inverse" : "brand"}>
            {label}
          </EditorialLabel>
        </Reveal>
      ) : null}

      <Reveal delay={label ? 80 : 0}>
        <h2
          id={id}
          className={`mt-sm font-display font-light leading-[1.05] tracking-[-0.01em] text-balance ${
            titleSizes[size]
          } ${isDeep ? "text-ink-inverse" : "text-ink-strong"}`}
        >
          {title}
        </h2>
      </Reveal>

      {rule ? (
        <Reveal
          variant="line"
          delay={160}
          className={`mt-md h-px ${
            isDeep ? "bg-line-inverse" : "bg-line-strong"
          }`}
        />
      ) : null}

      {lead ? (
        <Reveal delay={200}>
          <p
            className={`mt-md max-w-reading text-base leading-relaxed text-pretty ${
              isDeep ? "text-ink-inverse-muted" : "text-ink-muted"
            }`}
          >
            {lead}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

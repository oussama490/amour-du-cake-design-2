import Link from "next/link";
import type { ReactNode } from "react";

type AnimatedLinkProps = {
  href: string;
  children: ReactNode;
  /** Flèche qui avance légèrement au survol et au focus. */
  withArrow?: boolean;
  tone?: "brand" | "strong" | "inverse";
  className?: string;
};

const tones = {
  brand: "text-ink-brand",
  strong: "text-ink-strong",
  inverse: "text-ink-inverse",
} as const;

export default function AnimatedLink({
  href,
  children,
  withArrow = true,
  tone = "brand",
  className = "",
}: AnimatedLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-baseline gap-xs text-sm font-medium uppercase tracking-[0.12em] ${tones[tone]} ${className}`}
    >
      <span className="relative">
        {children}
        <span
          aria-hidden="true"
          className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-current opacity-35 transition-opacity duration-(--duration-settled) ease-exit group-hover:opacity-100 group-focus-visible:opacity-100"
        />
      </span>
      {withArrow ? (
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-(--duration-settled) ease-exit group-hover:translate-x-1 group-focus-visible:translate-x-1"
        >
          →
        </span>
      ) : null}
    </Link>
  );
}

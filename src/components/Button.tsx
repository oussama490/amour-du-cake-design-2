import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant =
  | "solid"
  | "outline"
  | "inverse"
  | "outline-inverse"
  | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

type LinkProps = CommonProps & {
  href: string;
  type?: never;
  onClick?: never;
  disabled?: never;
  loading?: never;
};

type ActionProps = CommonProps & {
  href?: never;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
};

type ButtonProps = LinkProps | ActionProps;

const base =
  "group inline-flex items-center justify-center gap-xs rounded-frame text-center font-medium tracking-[0.04em] transition-[background-color,color,border-color,transform,box-shadow] duration-(--duration-settled) ease-exit hover:-translate-y-px active:translate-y-0 disabled:pointer-events-none disabled:opacity-50";

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-11 px-md py-xs text-sm",
  md: "min-h-12 px-lg py-xs text-sm",
  lg: "min-h-14 px-xl py-sm text-base",
};

const variants: Record<ButtonVariant, string> = {
  /* Pink fill + dark brown text: white-on-pink fails WCAG AA at #D98FA3. */
  solid:
    "bg-pink text-ink-strong hover:bg-pink-hover hover:shadow-hairline-strong",
  outline:
    "border border-pink text-ink-brand hover:bg-pink-soft hover:text-ink-strong",
  inverse: "bg-ink-inverse text-ink-strong hover:bg-pink-soft",
  "outline-inverse":
    "border border-line-inverse text-ink-inverse hover:bg-line-inverse",
  ghost: "text-ink-brand hover:bg-pink-soft",
};

export default function Button(props: ButtonProps) {
  const {
    children,
    variant = "solid",
    size = "md",
    className = "",
  } = props;

  const classes =
    `${base} ${sizes[size]} ${variants[variant]} ${className}`.trim();

  if ("href" in props && props.href !== undefined) {
    const { href } = props;
    const isExternal = /^https?:\/\//.test(href);

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noreferrer noopener"
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = "button", onClick, disabled, loading } = props as ActionProps;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={classes}
    >
      {children}
    </button>
  );
}

import type { CSSProperties, ElementType, ReactNode } from "react";

type RevealVariant = "rise" | "line" | "frame";

const variantClasses: Record<RevealVariant, string> = {
  rise: "reveal",
  line: "reveal-line",
  frame: "reveal-frame",
};

type RevealProps = {
  children?: ReactNode;
  /** Élément rendu. Reste un conteneur neutre par défaut. */
  as?: "div" | "section" | "article" | "figure" | "li" | "p" | "span" | "header";
  variant?: RevealVariant;
  /** Décalage d'apparition, en millisecondes, pour orchestrer une suite. */
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

/**
 * Marque un élément à révéler. L'observation est centralisée dans
 * `RevealController`, ce qui évite un composant client par apparition.
 */
export default function Reveal({
  children,
  as = "div",
  variant = "rise",
  delay = 0,
  className = "",
  style,
}: RevealProps) {
  const Tag = as as ElementType;

  return (
    <Tag
      className={`${variantClasses[variant]} ${className}`.trim()}
      style={{ "--reveal-delay": `${delay}ms`, ...style } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

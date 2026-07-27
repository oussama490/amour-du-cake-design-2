"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

type RevealVariant = "rise" | "line" | "frame";

const variantClasses: Record<RevealVariant, string> = {
  rise: "reveal",
  line: "reveal-line",
  frame: "reveal-frame",
};

type RevealProps = {
  children?: ReactNode;
  as?: "div" | "section" | "article" | "figure" | "li" | "p" | "span" | "header";
  variant?: RevealVariant;
  /** Décalage d'apparition, en millisecondes. */
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotion() {
  return false;
}

/**
 * Apparition au scroll. `revealed` ne passe à true qu’après le mount
 * pour éviter tout décalage d’hydratation SSR/client.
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
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setRevealed(true);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <Tag
      ref={ref}
      className={`${variantClasses[variant]} ${className}`.trim()}
      style={{ "--reveal-delay": `${delay}ms`, ...style } as CSSProperties}
      {...(revealed ? { "data-revealed": "true" } : {})}
    >
      {children}
    </Tag>
  );
}

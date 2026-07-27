"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = [
  ".reveal:not([data-revealed])",
  ".reveal-line:not([data-revealed])",
  ".reveal-frame:not([data-revealed])",
].join(", ");

/**
 * Observateur unique pour toutes les révélations de la page. Relancé à chaque
 * navigation, puisque le nouveau contenu est monté avant cet effet.
 */
export default function RevealController() {
  const pathname = usePathname();

  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(SELECTOR),
    );

    if (targets.length === 0) {
      return;
    }

    const show = (element: HTMLElement) => {
      element.dataset.revealed = "true";
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      targets.forEach(show);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          show(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    targets.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

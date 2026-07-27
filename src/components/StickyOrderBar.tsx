"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Barre de commande mobile : reste visible après un léger défilement
 * pour convertir sans bloquer le contenu.
 */
export default function StickyOrderBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line-hairline bg-surface-brand px-sm pt-sm pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-(--duration-settled) ease-exit lg:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <Link
        href="/commander"
        className="flex min-h-12 w-full items-center justify-center rounded-frame bg-ink-brand text-base font-medium tracking-[0.04em] text-ink-inverse transition-colors duration-(--duration-quick) ease-exit hover:bg-ink-strong"
      >
        Commander mon gâteau
      </Link>
    </div>
  );
}

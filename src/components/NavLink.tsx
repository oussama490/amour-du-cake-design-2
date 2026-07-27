"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  label: string;
};

export function useIsActive(href: string) {
  const pathname = usePathname();
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function NavLink({ href, label }: NavLinkProps) {
  const isActive = useIsActive(href);

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`relative inline-flex h-full items-center text-xs uppercase tracking-[0.14em] transition-colors duration-(--duration-quick) ease-exit hover:text-ink-brand ${
        isActive ? "text-ink-brand" : "text-ink-muted"
      }`}
    >
      {label}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 -bottom-px h-px origin-left bg-ink-brand transition-transform duration-(--duration-settled) ease-exit ${
          isActive ? "scale-x-100" : "scale-x-0"
        }`}
      />
    </Link>
  );
}

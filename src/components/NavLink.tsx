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
      className={`relative inline-flex h-full items-center px-2xs text-sm tracking-[0.02em] transition-colors duration-(--duration-quick) ease-exit hover:text-ink-brand focus-visible:outline-offset-4 ${
        isActive ? "font-medium text-ink-brand" : "text-ink-muted"
      }`}
    >
      {label}
      <span
        aria-hidden="true"
        className={`absolute inset-x-2xs bottom-[12px] h-px origin-left bg-pink transition-transform duration-(--duration-settled) ease-exit motion-reduce:transition-none ${
          isActive ? "scale-x-100" : "scale-x-0"
        }`}
      />
    </Link>
  );
}

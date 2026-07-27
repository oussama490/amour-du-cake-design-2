"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { mainNav, orderCta, siteCity, siteName } from "@/data/site";
import MobileMenu from "./MobileMenu";
import NavLink from "./NavLink";

/**
 * Phase 3 — global sticky header.
 * Opaque warm-white surface, fixed height (no scroll resize jump),
 * desktop nav from lg, mobile menu below.
 */
export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-surface-base transition-[border-color] duration-(--duration-settled) ease-exit motion-reduce:transition-none ${
        scrolled ? "border-brown-border" : "border-line-hairline"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-wide items-center gap-2xs px-sm sm:h-16 sm:gap-sm lg:gap-md lg:px-lg">
        <Link
          href="/"
          className="flex min-w-0 flex-1 items-center gap-2xs rounded-field sm:flex-initial sm:gap-sm"
          aria-label={`${siteName} — Home`}
        >
          <span className="block size-9 shrink-0 overflow-hidden rounded-full shadow-hairline-strong sm:size-10">
            <Image
              src="/images/logo/amour-du-cake-logo.webp"
              alt=""
              width={256}
              height={256}
              priority
              sizes="40px"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-display text-[0.95rem] font-light tracking-[0.01em] text-ink-strong sm:text-base lg:text-lg">
              {siteName}
            </span>
            <span className="mt-0.5 hidden text-[0.6875rem] uppercase tracking-[0.18em] text-ink-muted sm:block">
              {siteCity}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="ml-auto hidden h-full lg:block"
        >
          <ul className="flex h-full items-stretch gap-xs xl:gap-sm">
            {mainNav.map((item) => (
              <li key={item.href} className="flex">
                <NavLink href={item.href} label={item.label} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2xs sm:gap-xs lg:ml-md lg:border-l lg:border-line-hairline lg:pl-md">
          <Link
            href={orderCta.href}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-frame bg-pink px-sm text-sm font-medium tracking-[0.04em] text-ink-strong transition-[background-color,transform] duration-(--duration-settled) ease-exit hover:-translate-y-px hover:bg-pink-hover focus-visible:outline-offset-4 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-md"
          >
            {orderCta.label}
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

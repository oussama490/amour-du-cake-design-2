"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { mainNav, orderCta, siteCity, siteName } from "@/data/site";
import MobileMenu from "./MobileMenu";
import NavLink from "./NavLink";

/**
 * Header compact sticky. Navigation complète dès `lg` ; hamburger en dessous.
 */
export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-line-hairline bg-surface-brand transition-[box-shadow] duration-(--duration-settled) ease-exit ${
        scrolled ? "shadow-[0_1px_0_var(--color-line-hairline)]" : ""
      }`}
    >
      <div
        className={`mx-auto flex max-w-wide items-center gap-xs px-sm sm:gap-sm lg:gap-md lg:px-lg ${
          scrolled ? "h-14" : "h-16"
        }`}
      >
        <Link
          href="/"
          className="flex min-w-0 flex-1 items-center gap-xs rounded-field sm:flex-initial lg:gap-sm"
        >
          <span
            className={`block shrink-0 overflow-hidden rounded-full shadow-hairline-strong ${
              scrolled ? "size-9" : "size-10"
            }`}
          >
            <Image
              src="/images/logo/amour-du-cake-logo.png"
              alt=""
              width={1254}
              height={1254}
              priority
              sizes="40px"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-display text-[0.95rem] font-light tracking-[0.01em] text-ink-strong sm:text-base lg:text-lg">
              {siteName}
            </span>
            <span className="mt-0.5 hidden text-[11px] uppercase tracking-[0.18em] text-ink-muted sm:block">
              {siteCity}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="ml-auto hidden h-full lg:block"
        >
          <ul className="flex h-full items-stretch gap-md">
            {mainNav.map((item) => (
              <li key={item.href} className="flex">
                <NavLink href={item.href} label={item.label} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-xs lg:ml-md lg:border-l lg:border-line-hairline lg:pl-md">
          <Link
            href={orderCta.href}
            className="inline-flex min-h-10 items-center justify-center rounded-frame bg-ink-brand px-sm text-sm font-medium tracking-[0.04em] text-ink-inverse transition-[background-color,transform] duration-(--duration-settled) ease-exit hover:-translate-y-px hover:bg-ink-strong sm:px-md"
          >
            <span className="sm:hidden">Commander</span>
            <span className="hidden sm:inline">{orderCta.label}</span>
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

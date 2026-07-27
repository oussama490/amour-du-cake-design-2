"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  confirmedContact,
  mainNav,
  orderCta,
  siteCity,
  siteName,
} from "@/data/site";
import Button from "./Button";

/** Compact footer nav — primary destinations only (no Home duplicate). */
const footerNav = mainNav.filter((item) => item.href !== "/");

const linkClasses =
  "inline-flex min-h-11 items-center text-sm text-ink-inverse-muted transition-colors duration-(--duration-quick) ease-exit hover:text-ink-inverse focus-visible:outline-offset-4";

/**
 * Phase 3 — compact customer-facing footer.
 * Only verified information: no placeholders, no invented contact details.
 */
export default function SiteFooter() {
  const year = new Date().getFullYear();
  const instagram = confirmedContact.instagram;
  const pathname = usePathname();
  /* Homepage sticky order bar overlaps the footer on small screens. */
  const clearStickyBar = pathname === "/";

  return (
    <footer
      data-surface="deep"
      className={`bg-surface-deep text-ink-inverse ${
        clearStickyBar
          ? "pb-[max(5.5rem,calc(4.25rem+env(safe-area-inset-bottom)))] lg:pb-0"
          : "pb-[env(safe-area-inset-bottom)]"
      }`}
    >
      <div className="mx-auto max-w-wide px-sm py-lg lg:px-lg lg:py-xl">
        <div className="flex flex-col gap-lg lg:flex-row lg:items-start lg:justify-between lg:gap-xl">
          <div className="max-w-[36ch]">
            <Link
              href="/"
              className="inline-flex items-center gap-xs rounded-field focus-visible:outline-offset-4 sm:gap-sm"
              aria-label={`${siteName} — Home`}
            >
              <span className="block size-10 overflow-hidden rounded-full shadow-hairline sm:size-11">
                <Image
                  src="/images/logo/amour-du-cake-logo.webp"
                  alt=""
                  width={256}
                  height={256}
                  loading="lazy"
                  sizes="44px"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="font-display text-xl font-light leading-none sm:text-2xl">
                {siteName}
              </span>
            </Link>

            <p className="mt-sm font-display text-lg font-light italic leading-snug text-ink-inverse">
              Handmade creations, shaped with you.
            </p>

            <p className="mt-sm text-xs uppercase tracking-[0.16em] text-ink-inverse-muted">
              {siteCity}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-col gap-md lg:flex-row lg:gap-2xl"
          >
            <ul className="flex flex-wrap gap-x-md gap-y-2xs lg:min-w-[10rem] lg:flex-col lg:flex-nowrap">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClasses}>
                    {item.label}
                  </Link>
                </li>
              ))}
              {instagram ? (
                <li>
                  <a
                    href={instagram}
                    className={linkClasses}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Instagram
                  </a>
                </li>
              ) : null}
            </ul>

            <div>
              <Button href={orderCta.href} size="sm" className="w-fit">
                {orderCta.label}
              </Button>
            </div>
          </nav>
        </div>

        <div className="mt-lg border-t border-line-inverse pt-md">
          <p className="text-xs text-ink-inverse-muted">
            © {year} {siteName}
          </p>
        </div>
      </div>
    </footer>
  );
}

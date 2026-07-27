import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import {
  confirmedContact,
  legalNav,
  mainNav,
  orderCta,
  siteCity,
  siteName,
} from "@/data/site";
import Button from "./Button";
import ContentToConfirm from "./ContentToConfirm";
import EditorialLabel from "./EditorialLabel";

const columnLinkClasses =
  "inline-flex min-h-11 items-center py-1 text-sm text-ink-inverse-muted transition-colors duration-(--duration-quick) ease-exit hover:text-ink-inverse focus-visible:outline-offset-4";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer data-surface="deep" className="bg-surface-deep text-ink-inverse">
      <div className="mx-auto max-w-wide px-sm py-xl lg:px-lg lg:py-2xl">
        <div className="grid gap-xl lg:grid-cols-12 lg:gap-lg lg:items-start">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-sm rounded-field focus-visible:outline-offset-4"
              aria-label={`${siteName} — Home`}
            >
              <span className="block size-12 overflow-hidden rounded-full shadow-hairline">
                <Image
                  src="/images/logo/amour-du-cake-logo.webp"
                  alt=""
                  width={256}
                  height={256}
                  loading="lazy"
                  sizes="48px"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="font-display text-2xl font-light leading-none">
                {siteName}
              </span>
            </Link>

            <p className="mt-md max-w-[34ch] font-display text-xl font-light italic leading-snug text-ink-inverse">
              Handmade creations, shaped with you.
            </p>

            <p className="mt-md flex items-center gap-xs text-xs uppercase tracking-[0.16em] text-ink-inverse-muted">
              <span aria-hidden="true" className="h-px w-lg bg-line-inverse" />
              {siteCity}
            </p>

            <div className="mt-md max-w-[36ch] space-y-sm text-sm text-ink-inverse-muted">
              {confirmedContact.email ? (
                <p>
                  <a
                    href={`mailto:${confirmedContact.email}`}
                    className="hover:text-ink-inverse focus-visible:outline-offset-4"
                  >
                    {confirmedContact.email}
                  </a>
                </p>
              ) : (
                <ContentToConfirm subject="Contact email" tone="deep" />
              )}
              {confirmedContact.phone ? (
                <p>
                  <a
                    href={`tel:${confirmedContact.phone}`}
                    className="hover:text-ink-inverse focus-visible:outline-offset-4"
                  >
                    {confirmedContact.phone}
                  </a>
                </p>
              ) : null}
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid gap-lg sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3"
          >
            <div>
              <EditorialLabel tone="inverse">Explore</EditorialLabel>
              <ul className="mt-sm flex flex-col">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={columnLinkClasses}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <EditorialLabel tone="inverse">Categories</EditorialLabel>
              <ul className="mt-sm flex flex-col">
                {categories.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/creations?category=${category.slug}`}
                      className={columnLinkClasses}
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <EditorialLabel tone="inverse">Request</EditorialLabel>
              <ul className="mt-sm flex flex-col">
                <li>
                  <Link href={orderCta.href} className={columnLinkClasses}>
                    Send a cake request
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className={columnLinkClasses}>
                    Write to us
                  </Link>
                </li>
                <li>
                  {confirmedContact.instagram ? (
                    <a
                      href={confirmedContact.instagram}
                      className={columnLinkClasses}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      Instagram
                    </a>
                  ) : (
                    <div className="py-1">
                      <ContentToConfirm subject="Instagram" tone="deep" />
                    </div>
                  )}
                </li>
              </ul>
              <div className="mt-md">
                <Button href={orderCta.href} size="sm">
                  {orderCta.label}
                </Button>
              </div>
            </div>
          </nav>
        </div>

        <div className="mt-xl h-px bg-line-inverse lg:mt-2xl" />

        <div className="flex flex-col gap-sm pt-md sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-inverse-muted">
            © {year} {siteName}
          </p>
          <ul className="flex flex-wrap gap-md">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-xs text-ink-inverse-muted underline-offset-4 transition-colors duration-(--duration-quick) ease-exit hover:text-ink-inverse hover:underline focus-visible:outline-offset-4"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

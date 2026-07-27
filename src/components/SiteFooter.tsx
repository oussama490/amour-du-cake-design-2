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
import ContentToConfirm from "./ContentToConfirm";
import EditorialLabel from "./EditorialLabel";

const columnLinkClasses =
  "inline-block py-1 text-sm text-ink-inverse-muted transition-colors duration-(--duration-quick) ease-exit hover:text-ink-inverse";

export default function SiteFooter() {
  return (
    <footer data-surface="deep" className="bg-surface-deep text-ink-inverse">
      <div className="mx-auto max-w-[1320px] px-sm py-xl lg:px-lg lg:py-2xl">
        <div className="grid gap-xl lg:grid-cols-12 lg:gap-lg">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-sm">
              <span className="block size-12 overflow-hidden rounded-full">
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
              <span className="font-display text-2xl font-light">
                {siteName}
              </span>
            </div>

            <p className="mt-md max-w-[36ch] font-display text-xl font-light italic leading-snug text-ink-inverse">
              Des créations artisanales, faites à la main, pensées avec vous.
            </p>

            <p className="mt-md flex items-center gap-xs text-xs uppercase tracking-[0.16em] text-ink-inverse-muted">
              <span aria-hidden="true" className="h-px w-lg bg-line-inverse" />
              {siteCity}
            </p>

            <div className="mt-md space-y-2 text-sm text-ink-inverse-muted">
              {confirmedContact.email ? (
                <p>
                  <a
                    href={`mailto:${confirmedContact.email}`}
                    className="hover:text-ink-inverse"
                  >
                    {confirmedContact.email}
                  </a>
                </p>
              ) : (
                <ContentToConfirm subject="Courriel de contact" tone="deep" />
              )}
              {confirmedContact.phone ? (
                <p>
                  <a
                    href={`tel:${confirmedContact.phone}`}
                    className="hover:text-ink-inverse"
                  >
                    {confirmedContact.phone}
                  </a>
                </p>
              ) : null}
            </div>
          </div>

          <nav
            aria-label="Navigation du pied de page"
            className="grid gap-lg sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3"
          >
            <div>
              <EditorialLabel tone="inverse">Le site</EditorialLabel>
              <ul className="mt-md flex flex-col gap-2xs">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={columnLinkClasses}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/faq" className={columnLinkClasses}>
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <EditorialLabel tone="inverse">Catégories</EditorialLabel>
              <ul className="mt-md flex flex-col gap-2xs">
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
              <EditorialLabel tone="inverse">Commander</EditorialLabel>
              <ul className="mt-md flex flex-col gap-2xs">
                <li>
                  <Link href={orderCta.href} className={columnLinkClasses}>
                    Envoyer une demande
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className={columnLinkClasses}>
                    Nous écrire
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
                    <ContentToConfirm subject="Instagram" tone="deep" />
                  )}
                </li>
              </ul>
              <div className="mt-md max-w-[32ch]">
                <ContentToConfirm
                  subject="Zone de ramassage / livraison"
                  tone="deep"
                />
              </div>
            </div>
          </nav>
        </div>

        <div className="mt-xl h-px bg-line-inverse lg:mt-2xl" />

        <div className="flex flex-col gap-sm pt-md sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-inverse-muted">
            © {new Date().getFullYear()} {siteName}
          </p>
          <ul className="flex flex-wrap gap-md">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-xs text-ink-inverse-muted underline-offset-4 transition-colors duration-(--duration-quick) ease-exit hover:text-ink-inverse hover:underline"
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

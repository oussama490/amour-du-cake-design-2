import type { Metadata } from "next";
import { Fraunces, Karla } from "next/font/google";
import "./globals.css";
import RevealController from "@/components/RevealController";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { siteCity, siteDescription, siteName, siteUrl } from "@/data/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
});

const karla = Karla({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-karla",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Gâteaux personnalisés à Montréal`,
    template: `%s — ${siteName}`,
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    locale: "fr_CA",
    siteName,
    title: `${siteName} — Gâteaux personnalisés à Montréal`,
    description: siteDescription,
  },
};

const bakeryJsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: siteName,
  description: siteDescription,
  url: siteUrl,
  areaServed: {
    "@type": "City",
    name: siteCity,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${karla.variable}`}>
      <body>
        <noscript>
          <style>
            {".reveal,.reveal-line,.reveal-frame{opacity:1;transform:none;clip-path:none}"}
          </style>
        </noscript>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(bakeryJsonLd) }}
        />

        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-sm focus:top-sm focus:z-[60] focus:rounded-frame focus:bg-ink-brand focus:px-md focus:py-xs focus:text-sm focus:text-ink-inverse"
        >
          Aller au contenu
        </a>

        <SiteHeader />
        <main id="contenu">{children}</main>
        <SiteFooter />
        <RevealController />
      </body>
    </html>
  );
}

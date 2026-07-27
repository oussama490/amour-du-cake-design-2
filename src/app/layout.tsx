import type { Metadata } from "next";
import { Fraunces, Karla } from "next/font/google";
import "./globals.css";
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
    default: `${siteName} — Custom cakes in Montreal`,
    template: `%s — ${siteName}`,
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName,
    title: `${siteName} — Custom cakes in Montreal`,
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
    <html lang="en" className={`${fraunces.variable} ${karla.variable}`}>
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
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-sm focus:top-sm focus:z-[60] focus:rounded-frame focus:bg-pink focus:px-md focus:py-xs focus:text-sm focus:text-ink-strong"
        >
          Skip to content
        </a>

        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

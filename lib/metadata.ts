import type { Metadata } from "next";

export const siteConfig = {
  name: "MPE Instalacje Elektryczne",
  description:
    "Montaż i modernizacja instalacji elektrycznych, układanie przewodów, gniazdka, włączniki i oświetlenie. Bolesławiec, Jelenia Góra i okolice.",
  url: new URL(process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://mpeinstalacje.pl").origin,
};

export const defaultMetadata: Metadata = {
  title: {
    default: "Elektryk Bolesławiec i Jelenia Góra | MPE Instalacje Elektryczne",
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "elektryk Bolesławiec",
    "elektryk Jelenia Góra",
    "instalacje elektryczne w domu",
    "elektryk budowlany",
    "montaż instalacji w domu",
    "wymiana gniazdek i włączników",
    "montaż lamp i oświetlenia",
  ],
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "/",
    title: "Elektryk w Bolesławcu i Jeleniej Górze | MPE",
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/images/brand.png",
        width: 325,
        height: 442,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Elektryk w Bolesławcu i Jeleniej Górze | MPE",
    description: siteConfig.description,
    images: ["/images/brand.png"],
  },
  robots: { index: true, follow: true },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION.trim() } : undefined,
  category: "Usługi elektryczne",
};

import { Metadata } from "next";

export const siteConfig = {
  name: "MPE Instalacje Elektryczne",
  description:
    "Kompleksowe instalacje elektryczne dla domów i mieszkań. Specjalizacja w mieszkaniówce: od projektu po montaż. Bolesławiec, Jelenia Góra i okolice.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://mpeinstalacje.pl",
};

export const defaultMetadata: Metadata = {
  title: {
    default: `${siteConfig.name} | Elektryka Mieszkaniowa`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "elektryk Bolesławiec",
    "elektryk Jelenia Góra",
    "instalacje elektryczne mieszkaniówka",
    "elektryk budowlany",
    "montaż instalacji w domu",
  ],
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "/",
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/images/brand.png",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: ["/images/brand.png"],
  },
  robots: { index: true, follow: true },
  category: "Usługi elektryczne",
};

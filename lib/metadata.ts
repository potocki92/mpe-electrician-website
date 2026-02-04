import { Metadata } from "next";

export const siteConfig = {
  name: "MPE Instalacje Elektryczne",
  description:
    "Kompleksowe instalacje elektryczne dla domów i mieszkań. Specjalizacja w mieszkaniówce: od projektu po montaż. Bolesławiec, Jelenia Góra i okolice.",
  url:
    process.env.URL || "https://v0-electrician-website-design-flame.vercel.app",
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
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "/",
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  robots: { index: true, follow: true },
  icons: { icon: "/images/brand.png" },
};

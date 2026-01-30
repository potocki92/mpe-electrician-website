import React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ServiceProvider } from "@/context/ServiceContext";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "MPE Instalacje Elektryczne | Niemiecki Standard VDE",
    template: "%s | MPE Instalacje",
  },
  description:
    "Profesjonalne usługi elektryczne: montaż osprzętu, układanie instalacji i modernizacja rozdzielni. 2 lata doświadczenia w Niemczech, standard VDE. Szybko, bezpiecznie i precyzyjnie.",
  keywords: [
    "elektryk",
    "instalacje elektryczne",
    "montaż gniazdek",
    "pomiary elektryczne",
    "modernizacja rozdzielni",
    "VDE",
    "elektryk Niemcy",
  ],
  authors: [{ name: "MPE Instalacje Elektryczne" }],
  creator: "MPE Instalacje",
  metadataBase: new URL(process.env.URL!),
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: process.env.URL!,
    title: "MPE Instalacje Elektryczne | Niemiecki Standard Pracy",
    description:
      "Solidny elektryk ze standardami VDE. Sprawdź cennik i zamów montaż!",
    siteName: "MPE Instalacje Elektryczne",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MPE Instalacje Elektryczne - usługi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MPE Instalacje Elektryczne",
    description: "Instalacje elektryczne w standardzie VDE.",
    images: ["/images/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/images/brand.png",
    apple: "/images/brand.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Electrician",
    name: "MPE Instalacje Elektryczne",
    image: `${process.env.URL!}/brand.png"`,
    url: process.env.URL!,
    telephone: "+48XXXXXXXXX",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bolesławiec",
      addressCountry: "PL",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 52.2297,
      longitude: 21.0122,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    priceRange: "$$",
  };
  return (
    <html lang="pl">
      <body className={`font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ServiceProvider>{children}</ServiceProvider>
        <Analytics />
      </body>
    </html>
  );
}

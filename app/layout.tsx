import { Geist, Geist_Mono } from "next/font/google";
import React from "react";

import { PageAnalytics } from "@/components/analytics/PageAnalytics";
import { ConsentedAnalytics } from "@/components/consent/ConsentedAnalytics";
import { CookieBanner } from "@/components/consent/CookieBanner";
import { ConsentProvider } from "@/context/ConsentContext";
import { CatalogProvider } from "@/context/CatalogContext";
import { ServiceProvider } from "@/context/ServiceContext";
import { defaultMetadata, siteConfig } from "@/lib/metadata";
import "./globals.css";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata = defaultMetadata;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Electrician",
    "@id": `${siteConfig.url}/#electrician`,
    name: siteConfig.name,
    url: siteConfig.url,
    image: `${siteConfig.url}/images/brand.png`,
    telephone: process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER,
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bolesławiec",
      addressRegion: "Dolnośląskie",
      addressCountry: "PL",
    },
    geo: { "@type": "GeoCoordinates", latitude: 51.2628, longitude: 15.5649 },
    areaServed: ["Bolesławiec", "Jelenia Góra", "Dolny Śląsk"],
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    description:
      "Montaż i modernizacja instalacji elektrycznych, okablowanie, gniazdka, łączniki i oświetlenie w domach i mieszkaniach.",
  };

  return (
    <html lang="pl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
        suppressHydrationWarning={true}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ConsentProvider>
          <CatalogProvider><ServiceProvider>{children}</ServiceProvider></CatalogProvider>
          <PageAnalytics />
          <CookieBanner />
          <ConsentedAnalytics />
        </ConsentProvider>
      </body>
    </html>
  );
}

import React from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ServiceProvider } from "@/context/ServiceContext";
import { defaultMetadata } from "@/lib/metadata"; // importujemy metadane
import "./globals.css";
import { PageAnalytics } from "@/components/analytics/PageAnalytics";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata = defaultMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Electrician",
    name: "MPE Instalacje Elektryczne",
    address: { "@type": "PostalAddress", addressLocality: "Bolesławiec", addressRegion: "Dolnośląskie", addressCountry: "PL" },
    geo: { "@type": "GeoCoordinates", latitude: 51.2628, longitude: 15.5649 },
    areaServed: ["Bolesławiec", "Jelenia Góra", "Dolny Śląsk"],
    description: "Specjalizacja: instalacje elektryczne w domach i mieszkaniach.",
  };

  return (
    <html lang="pl">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <script 
          type="application/ld+json" 
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} 
        />
        <ServiceProvider>{children}</ServiceProvider>
        <PageAnalytics />
        <Analytics />
      </body>
    </html>
  );
}
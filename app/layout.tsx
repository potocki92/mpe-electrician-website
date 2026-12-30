import { Geist, Geist_Mono } from "next/font/google";
import React from "react";

import { PageAnalytics } from "@/components/analytics/PageAnalytics";
import { ConsentedAnalytics } from "@/components/consent/ConsentedAnalytics";
import { CookieBanner } from "@/components/consent/CookieBanner";
import { ConsentProvider } from "@/context/ConsentContext";
import { CatalogProvider } from "@/context/CatalogContext";
import { ServiceProvider } from "@/context/ServiceContext";
import { defaultMetadata } from "@/lib/metadata";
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
  return (
    <html lang="pl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
        suppressHydrationWarning={true}
      >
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

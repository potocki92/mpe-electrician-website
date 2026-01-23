import React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ServiceProvider } from "@/context/ServiceContext";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MPE Instalacje Elektryczne | Niemiecki Standard Pracy",
  description:
    "Profesjonalne usługi elektryczne z 2-letnim doświadczeniem z Niemiec. Montaż osprzętu, układanie instalacji, modernizacja rozdzielni. Precyzja VDE.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/images/logo.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/images/logo.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className={`font-sans antialiased`}>
        <ServiceProvider>{children}</ServiceProvider>
        <Analytics />
      </body>
    </html>
  );
}

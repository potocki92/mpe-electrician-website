"use client";

import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { usePathname } from "next/navigation";

import { useConsent } from "@/context/ConsentContext";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/**
 * Ładuje narzędzia analityczne (Vercel Analytics + GTM/GA4) wyłącznie po wyrażeniu
 * zgody RODO. Dzięki temu żaden skrypt śledzący nie startuje przed akceptacją banera.
 *
 * Priorytet: jeśli ustawiono `NEXT_PUBLIC_GTM_ID`, ładowany jest Google Tag Manager;
 * w przeciwnym razie — przy `NEXT_PUBLIC_GA_ID` — bezpośrednio GA4 (gtag.js).
 */
export const ConsentedAnalytics = () => {
  const { hasConsent } = useConsent();

  const pathname = usePathname();
  if (!hasConsent || pathname === "/inwestycja" || pathname === "/wycena" || pathname === "/admin" || pathname?.startsWith("/admin/")) return null;

  return (
    <>
      <Analytics />

      {GTM_ID ? (
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      ) : GA_ID ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');`}
          </Script>
        </>
      ) : null}
    </>
  );
};


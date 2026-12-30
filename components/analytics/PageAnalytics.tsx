"use client";

import "@/lib/analytics/client/init.client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useConsent } from "@/context/ConsentContext";
import { trackEvent } from "@/lib/analytics/client/event.client";
import { publicPage } from "@/lib/analytics/core/public-events";

/** Record one page view per navigation, only once consent exists. Reloads and return visits count. */
export const PageAnalytics = () => {
  const pathname = usePathname();
  const { hasConsent } = useConsent();
  const lastPath = useRef<string | null>(null);
  useEffect(() => {
    const page = publicPage(pathname);
    if (!hasConsent || !page) { lastPath.current = null; return; }
    if (lastPath.current === page) return;
    if (trackEvent({ event: "page_view", page })) lastPath.current = page;
  }, [pathname, hasConsent]);
  useEffect(() => {
    if (!hasConsent || !publicPage(pathname)) return;
    const click = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.protocol === "tel:") trackEvent({event:"phone_click"});
      else if (link.protocol === "https:" && link.hostname === "wa.me") trackEvent({event:"whatsapp_click"});
    };
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, [pathname, hasConsent]);
  return null;
};

"use client";
import "@/lib/analytics/client/init.client";

import { useEffect } from "react";

import { useBreakpoint } from "@/hooks/useBreakpoint";
import { trackEvent } from "@/lib/analytics/client/event.client";
import { apiAnalyticsSender } from "@/lib/analytics/client/sender.client";
import { registerSender } from "@/lib/analytics/core/sender";
import { shouldTrackPageViewInSession } from "@/lib/analytics/client/session.client";

if (typeof window !== "undefined") {
  registerSender(apiAnalyticsSender);
}
/**
 * PageAnalytics Component
 *
 * Automatically tracks page views when a page is mounted.
 * This component is client-only and should be placed in a top-level layout or page.
 *
 * Features:
 * - Tracks the current pathname
 * - Detects device type (mobile/desktop)
 * - Safe for SSR (window is checked)
 *
 * @component
 * @returns {null} Does not render any UI
 */
export const PageAnalytics = () => {
  const isMobile = !useBreakpoint("md", "up");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const page = window.location.pathname;
    const device: "mobile" | "desktop" = isMobile ? "mobile" : "desktop";

    if (!shouldTrackPageViewInSession(page)) return;
    try {
      trackEvent({ event: "page_view", page, device });
    } catch (err) {
      console.error("[Analytics][Page] Failed to track page view", err);
    }
  }, [isMobile]);

  return null;
};

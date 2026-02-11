"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/track";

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
  useEffect(() => {
    if (typeof window === "undefined") return;

    const page = window.location.pathname;
    const device: "mobile" | "desktop" = window.innerWidth < 768 ? "mobile" : "desktop";

    try {
      trackEvent({ event: "page_view", page, device });
    } catch (err) {
      console.error("[Analytics][Page] Failed to track page view", err);
    }
  }, []);

  return null;
};

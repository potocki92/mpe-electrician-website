"use client";
import "@/lib/analytics/client/init.client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { useBreakpoint } from "@/hooks/useBreakpoint";
import { trackEvent } from "@/lib/analytics/client/event.client";
import { shouldTrackPageViewInSession } from "@/lib/analytics/client/session.client";

/**
 * PageAnalytics Component
 *
 * Automatically tracks page views on every client-side navigation.
 * This component is client-only and should be placed in a top-level layout.
 *
 * Features:
 * - Reacts to App Router navigation via `usePathname` (not only hard reloads)
 * - Detects device type (mobile/desktop)
 * - Deduplicates page views per session
 * - Safe for SSR (window is checked)
 *
 * The sender is registered once as a side effect of importing
 * `@/lib/analytics/client/init.client`, so no extra registration is needed here.
 *
 * @component
 * @returns {null} Does not render any UI
 */
export const PageAnalytics = () => {
  const isMobile = !useBreakpoint("md", "up");
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined" || !pathname || pathname === "/admin" || pathname.startsWith("/admin/")) return;

    const device: "mobile" | "desktop" = isMobile ? "mobile" : "desktop";

    if (!shouldTrackPageViewInSession(pathname)) return;
    try {
      trackEvent({ event: "page_view", page: pathname, device });
    } catch (err) {
      console.error("[Analytics][Page] Failed to track page view", err);
    }
  }, [pathname, isMobile]);

  return null;
};

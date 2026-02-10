"use client";
import { useEffect } from "react";

import { trackEvent } from "@/lib/analytics/track"

export const PageAnalytics = () => {
  useEffect(() => {
    trackEvent({
      event: "page_view",
      page: window.location.pathname,
      device: window.innerWidth < 768 ? "mobile" : "desktop",
    });
  }, []);

  return null;
};
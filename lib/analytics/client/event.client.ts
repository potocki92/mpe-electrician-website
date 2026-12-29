"use client";

import { TrackEventPayload } from "../core/types";
import { publicPage } from "../core/public-events";
import { hasAnalyticsConsent } from "./consent.client";
import { enqueueEvent } from "./queue.client";
import { getSessionId } from "./session.client";
import { pushEventToDataLayer } from "./tracking.client";

/** No form content, identifying data, query string or admin page is tracked. */
export const trackEvent = (payload: TrackEventPayload): boolean => {
  if (!hasAnalyticsConsent() || typeof window === "undefined") return false;
  const page = publicPage(window.location.pathname);
  if (!page) return false;
  try {
    const event = { ...payload, page, device: window.matchMedia("(max-width: 767px)").matches ? "mobile" as const : "desktop" as const,
      sessionId: getSessionId(), eventId: crypto.randomUUID() };
    if (!enqueueEvent(event)) return false;
    try { pushEventToDataLayer({ ...payload, page, device: event.device }); } catch { /* Optional third-party analytics must not affect our queue. */ }
    return true;
  } catch { return false; }
};

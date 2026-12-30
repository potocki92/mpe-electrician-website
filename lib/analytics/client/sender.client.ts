"use client";

import { AnalyticsAPI } from "@/lib/api/types";
import { AnalyticsDeliveryError, parseRetryAfter } from "../core/delivery-error";
import type { TrackEventWithGeo } from "../core/types";

/** Preserve status and Retry-After; analytics is intentionally independent of the contact API client. */
export async function apiAnalyticsSender(events: TrackEventWithGeo[]): Promise<void> {
  const response = await fetch(AnalyticsAPI.endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(events),
    keepalive: true,
    credentials: "same-origin",
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new AnalyticsDeliveryError(response.status, parseRetryAfter(response.headers.get("Retry-After")));
  const payload = await response.json();
  if (payload?.success !== true) throw new AnalyticsDeliveryError(503);
}

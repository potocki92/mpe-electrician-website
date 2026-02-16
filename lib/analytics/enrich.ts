// lib/analytics/enrich.ts

import { TrackEvent, TrackEventWithGeo, GeoInfo } from "./types";

/**
 * Enriches analytics events with geo and default metadata.
 */
export const enrichEventsWithGeo = (
  events: TrackEvent[],
  geo: GeoInfo,
): TrackEventWithGeo[] => {
  return events.map((e) => ({
    ...e,
    geo,
    timestamp: e.timestamp ?? new Date().toISOString(),
    sessionId: e.sessionId ?? "::1",
  }));
};
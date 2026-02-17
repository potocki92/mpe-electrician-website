import { TrackEventPayload, TrackEventWithGeo, GeoInfo } from "./types";

/**
 * Enriches analytics events with geo and timestamp
 */
export const enrichEventsWithGeo = (
  events: TrackEventPayload[],
  geo: GeoInfo
): TrackEventWithGeo[] => {
  return events.map((event) => ({
    ...event,
    geo,
    timestamp: new Date().toISOString(),
    sessionId: event.sessionId ?? "::1",
  }));
};
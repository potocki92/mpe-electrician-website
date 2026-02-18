import { TrackEventPayload, TrackEventWithGeo, GeoInfo } from "./types";

/**
 * Enriches events with geo, timestamp and sessionId
 */
export const enrichEventsWithGeo = (
  events: TrackEventPayload[],
  geo: GeoInfo,
  defaultSessionId = "::1"
): TrackEventWithGeo[] => {
  return events.map((event) => ({
    ...event,
    geo,
    timestamp: new Date().toISOString(),
    sessionId:
      "sessionId" in event
        ? event.sessionId ?? defaultSessionId
        : defaultSessionId,
  }));
};

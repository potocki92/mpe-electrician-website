import { TrackEventPayload, TrackEventWithGeo, GeoInfo } from "./types";

/**
 * Wzbogaca tablicę zdarzeń analitycznych o dane geolokalizacyjne,
 * znacznik czasu oraz gwarantowane `sessionId`.
 *
 * @param events - Surowe zdarzenia do wzbogacenia.
 * @param geo - Znormalizowane informacje geograficzne przypisywane do każdego zdarzenia.
 * @param defaultSessionId - Wartość zapasowa używana, gdy zdarzenie nie zawiera `sessionId`.
 * @returns Nową tablicę zdarzeń gotowych do wysyłki/zapisu.
 */
export const enrichEventsWithGeo = (
  events: TrackEventPayload[],
  geo: GeoInfo,
  defaultSessionId = "anonymous"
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

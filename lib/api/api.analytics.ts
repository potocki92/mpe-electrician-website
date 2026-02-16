import { TrackEventPayload, TrackEventWithGeo } from "@/lib/analytics/types";
import { getSessionId } from "@/lib/analytics/session";

/** Max fetch timeout w ms */
const FETCH_TIMEOUT = 3000;
/**
 * Sends analytics events batch to Edge endpoint
 */
export const sendAnalyticsBatch = async (
  events: TrackEventPayload[],
): Promise<void> => {
  if (!events.length) return;

  const enrichedEvents: TrackEventWithGeo[] = events.map((e) => ({
    ...e,
    sessionId: getSessionId(),
    timestamp: new Date().toISOString(),
  }));

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT);

  try {
    await fetch("/api/analytics/edge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enrichedEvents),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeoutId);
  }
};
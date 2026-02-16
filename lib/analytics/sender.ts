import { getSessionId } from "./session";
import { TrackEventPayload } from "./types";

/** Max retries for sending events */
const MAX_RETRIES = 3;
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/**
 * Sends a batch of events with retry and timeout
 */
export const sendBatch = async (events: TrackEventPayload[], attempt = 1): Promise<void> => {
  if (!events.length) return;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    await fetch(`${baseUrl}/api/analytics/edge`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        events.map((e) => ({
          ...e,
          sessionId: getSessionId(),
          timestamp: new Date().toISOString(),
        }))
      ),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
  } catch (error) {
    if (attempt < MAX_RETRIES) {
      await new Promise((res) => setTimeout(res, 500));
      return sendBatch(events, attempt + 1);
    } else if (process.env.NODE_ENV === "development") {
      console.error("Analytics batch tracking failed:", events, error);
    }
  }
};

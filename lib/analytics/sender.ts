import { TrackEventPayload } from "@/lib/analytics/types";
import { storeAnalyticsBackend } from "@/lib/analytics/store.backend";

/** Max retries */
const MAX_RETRIES = 3;

export const sendBatch = async (
  events: TrackEventPayload[],
  attempt = 1,
): Promise<void> => {
  if (!events.length) return;

  try {
    const result =  storeAnalyticsBackend(events);
    if (!result.success) {
      throw new Error(result.error);
    }
  } catch (error) {
    if (attempt < MAX_RETRIES) {
      await new Promise((res) => setTimeout(res, 500));
      return sendBatch(events, attempt + 1);
    } else if (process.env.NODE_ENV === "development") {
      console.error("[Analytics][Sender] Batch tracking failed", { events, error });
    }
  }
};
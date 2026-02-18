import { createAppError } from "@/lib/error/error.utils";

import { storeAnalyticsBackend } from "../server/store.server";

import { enrichEventsWithGeo } from "./enrich";
import { GeoInfo, TrackEventPayload, TrackEventWithGeo } from "./types";

const MAX_RETRIES = 3;
const RETRY_DELAY = 500;

export const sendBatch = async (
  events: TrackEventPayload[],
  geo: GeoInfo,
  attempt = 1,
): Promise<void> => {
  if (!events.length) return;

  const enriched: TrackEventWithGeo[] = enrichEventsWithGeo(events, geo);
  try {
    await storeAnalyticsBackend(enriched);
  } catch (err: any) {
    if (attempt < MAX_RETRIES) {
      await new Promise((res) => setTimeout(res, RETRY_DELAY));
      return sendBatch(events, geo, attempt + 1);
    } else {
      createAppError({
        code: "ANALYTICS_ERROR",
        message: err?.message,
        userMessage: "Nie udało się wysłać batcha eventów",
        meta: { events, attempt },
      });
    }
  }
};

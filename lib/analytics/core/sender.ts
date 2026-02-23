import { createAppError } from "@/lib/error/error.utils";

import { enrichEventsWithGeo } from "./enrich";
import { GeoInfo, TrackEventPayload, TrackEventWithGeo } from "./types";

const MAX_RETRIES = 3;
const RETRY_DELAY = 500;

let senderFn: ((events: TrackEventWithGeo[]) => Promise<void>) | null = null;

/**
 * Registers transport function (API / server action / edge function)
 * Must be called during app bootstrap.
 */
export const registerSender = (
  fn: (events: TrackEventWithGeo[]) => Promise<void>,
) => {
  senderFn = fn;
};
/**
 * Sends enriched batch using registered sender.
 */
export const sendBatch = async (
  events: TrackEventPayload[],
  geo: GeoInfo,
  attempt = 1,
): Promise<void> => {
  if (!events.length) return;

  if (!senderFn) {
    createAppError({
      code: "ANALYTICS_ERROR",
      message: "No analytics sender registered",
      userMessage: "Analytics sender not initialized",
    });
    return;
  }

  const enriched: TrackEventWithGeo[] = enrichEventsWithGeo(events, geo);

  try {
    await senderFn(enriched);
  } catch (err: unknown) {
    if (attempt < MAX_RETRIES) {
      await new Promise((res) => setTimeout(res, RETRY_DELAY));
      return sendBatch(events, geo, attempt + 1);
    }

    createAppError({
      code: "ANALYTICS_ERROR",
      message: err instanceof Error ? err.message : undefined,
      userMessage: "Nie udało się wysłać batcha eventów",
      meta: { attempt, batchSize: events.length },
    });
  }
};

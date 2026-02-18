import { ErrorCode } from "@/lib/error/error.types";
import { createAppError } from "@/lib/error/error.utils";

import { storeAnalyticsBackend } from "../server/store.server";

import { TrackEventPayload } from "./types";

const MAX_RETRIES = 3;
const RETRY_DELAY = 500;

/**
 * Wysyła batch eventów z retry
 */
export const sendBatch = async (
  events: TrackEventPayload[],
  attempt = 1
): Promise<void> => {
  if (!events.length) return;

  try {
    const result = await storeAnalyticsBackend(events);
    if (!result.success) {
      throw new Error(result.error);
    }
  } catch (err: any) {
    if (attempt < MAX_RETRIES) {
      await new Promise((res) => setTimeout(res, RETRY_DELAY));
      return sendBatch(events, attempt + 1);
    } else {
      createAppError({
        code: ErrorCode.ANALYTICS_ERROR,
        message: err?.message,
        userMessage: "Nie udało się wysłać batcha eventów",
        meta: { events, attempt },
      });
    }
  }
};
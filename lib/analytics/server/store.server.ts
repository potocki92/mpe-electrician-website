import { storeAnalyticsEvents } from "./analytics.service";
import { TrackEventWithGeo } from "../core/types";
import { createAppError } from "@/lib/error/error.utils";
import { ErrorCode } from "@/lib/error/error.types";

/**
 * Backend storage wrapper with AppError integration
 */
export const storeAnalyticsBackend = async (
  events: TrackEventWithGeo[]
): Promise<void> => {
  try {
    await storeAnalyticsEvents(events);
  } catch (err: any) {
    throw createAppError({
      code: ErrorCode.ANALYTICS_ERROR,
      message: err?.message,
      meta: { events },
    });
  }
};
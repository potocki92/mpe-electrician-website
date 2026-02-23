import { createAppError } from "@/lib/error/error.utils";

import { TrackEventWithGeo } from "../core/types";

import { storeAnalyticsEvents } from "./analytics.server";

/**
 * Backend storage wrapper with AppError integration
 */
export const storeAnalyticsBackend = async (
  events: TrackEventWithGeo[]
): Promise<void> => {
  try {
    await storeAnalyticsEvents(events);
  } catch (err: unknown) {
    throw createAppError({
      code: "ANALYTICS_ERROR",
      message: err instanceof Error ? err.message : undefined,
      meta: { events },
    });
  }
};
"use client";

import { sendAnalytics } from "@/lib/api/api";
import { createAppError } from "@/lib/error/error.utils";

import { TrackEventWithGeo } from "../core/types";

export const apiAnalyticsSender = async (
  events: TrackEventWithGeo[],
): Promise<void> => {
  const response = await sendAnalytics(events);

  if (!response.success) {
    createAppError({
      code: "ANALYTICS_API_ERROR",
      message: response.error,
      meta: { batchSize: events.length },
    });

    throw new Error(response.error);
  }
};

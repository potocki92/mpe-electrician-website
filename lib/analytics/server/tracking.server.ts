import { createAppError } from "@/lib/error/error.utils";

import { enrichServerEvent } from "./enrich.server";
import { SERVER_EVENT_REGISTRY, ServerEventKey } from "./event.registry";
import { storeAnalyticsBackend } from "./store.server";

interface TrackServerEventOptions {
  sessionId?: string;
  userAgent?: string;
}

export const trackServerEvent = async (
  key: ServerEventKey,
  options?: TrackServerEventOptions,
): Promise<void> => {
  try {
    const factory = SERVER_EVENT_REGISTRY[key];

    if (!factory) {
      throw new Error(`Unknown analytics key: ${key}`);
    }

    const basePayload = factory();
    const enriched = enrichServerEvent(basePayload, options);

    await storeAnalyticsBackend([enriched]);
  } catch (err: any) {
    throw createAppError({
      code: "ANALYTICS_ERROR",
      message: err?.message || "Failed to track server event",
      meta: { key, options },
    });
  }
};
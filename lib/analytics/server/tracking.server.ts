import { createAppError } from "@/lib/error/error.utils";

import { TrackEventPayload } from "../core/types";

import { enrichServerEvent } from "./enrich.server";
import { SERVER_EVENT_REGISTRY, ServerEventKey } from "./event.registry";
import { storeAnalyticsBackend } from "./store.server";

interface TrackServerEventOptionsBase {
  sessionId?: string;
  userAgent?: string;
}
interface TrackServerEventOptions extends TrackServerEventOptionsBase {
  events?: TrackEventPayload[]; // Dla operacji masowych
}
export const trackServerEvent = async (
  key: ServerEventKey,
  options?: TrackServerEventOptions,
): Promise<void> => {
  try {
    let payloads: TrackEventPayload[] = [];
    if (key === "BULK_EVENTS") {
      if (!options?.events) {
        throw new Error("BULK_EVENTS requires events array");
      }
      payloads = options.events;
    } else {
      const registryKey = key as Exclude<ServerEventKey, "BULK_EVENTS">;

      const factory = SERVER_EVENT_REGISTRY[registryKey];
      
      if (!factory) throw new Error(`Unknown analytics key: ${key}`);
      payloads = [factory()];
    }
    const enrichedEvents = payloads.map((p) => enrichServerEvent(p, options));

    await storeAnalyticsBackend(enrichedEvents);
  } catch (err: unknown) {
    throw createAppError({
      registryKey: "ANALYTICS_ERROR",
      message: err instanceof Error ? err.message : "Failed to track server event",
      meta: { key, options },
    });
  }
};

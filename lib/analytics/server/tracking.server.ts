import { createAppError } from "@/lib/error/error.utils";

import { TrackEventPayload } from "../core/types";

import { enrichServerEvent } from "./enrich.server";
import { SERVER_EVENT_REGISTRY, ServerEventKey } from "./event.registry";
import { storeAnalyticsBackend } from "./store.server";

/**
 * Bazowe opcje kontekstu dla śledzenia zdarzeń serwerowych.
 */
interface TrackServerEventOptionsBase {
  sessionId?: string;
  userAgent?: string;
}

/**
 * Opcje śledzenia zdarzeń serwerowych.
 *
 * Dla klucza `BULK_EVENTS` pole `events` jest wymagane.
 */
interface TrackServerEventOptions extends TrackServerEventOptionsBase {
  events?: TrackEventPayload[];
}

/**
 * Rejestruje zdarzenie po stronie serwera na podstawie klucza z rejestru.
 *
 * @param key - Klucz zdarzenia z `ServerEventKey`.
 * @param options - Opcjonalny kontekst i dane batcha dla `BULK_EVENTS`.
 * @returns Promise zakończony po wzbogaceniu i zapisie zdarzeń.
 * @throws AppError z kodem `ANALYTICS_ERROR` przy błędzie walidacji lub zapisu.
 */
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

      if (!factory) {
        throw new Error(`Unknown analytics key: ${key}`);
      }

      payloads = [factory()];
    }

    const enrichedEvents = payloads.map((payload) =>
      enrichServerEvent(payload, options),
    );

    await storeAnalyticsBackend(enrichedEvents);
  } catch (err: unknown) {
    throw createAppError({
      code: "ANALYTICS_ERROR",
      message:
        err instanceof Error ? err.message : "Failed to track server event",
      meta: { key, options },
    });
  }
};

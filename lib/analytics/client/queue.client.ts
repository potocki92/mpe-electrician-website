import { sendBatch } from "@/lib/analytics/core/sender";
import { createAppError } from "@/lib/error/error.utils";

import { GeoInfo, TrackEventPayload } from "../core/types";

const eventQueue: TrackEventPayload[] = [];
let isProcessing = false;

const BATCH_INTERVAL = 2000;
const MAX_BATCH = 10;
const MAX_QUEUE = 500;

const UNKNOWN_GEO: GeoInfo = {
  country: "unknown",
  region: "unknown",
  city: "unknown",
};

/**
 * Dodaje zdarzenie analityczne do kolejki w pamięci.
 *
 * @param payload - Dane zdarzenia do dodania do kolejki.
 */
export const enqueueEvent = (payload: TrackEventPayload) => {
  if (eventQueue.length >= MAX_QUEUE) {
    createAppError({
      code: "ANALYTICS_ERROR",
      userMessage: "Kolejka eventów pełna, event odrzucony",
      meta: { payload },
    });
    return;
  }

  eventQueue.push(payload);
};

/**
 * Przetwarza kolejkę zdarzeń partiami i wysyła je przez warstwę core.
 *
 * Funkcja pilnuje, aby tylko jedno przetwarzanie działało równolegle.
 * W przypadku błędu zwraca batch na początek kolejki.
 */
const processQueue = async () => {
  if (isProcessing) return;
  isProcessing = true;

  while (eventQueue.length > 0) {
    const batch = eventQueue.splice(0, MAX_BATCH);

    try {
      await sendBatch(batch, UNKNOWN_GEO);
    } catch {
      eventQueue.unshift(...batch);
      createAppError({
        code: "ANALYTICS_ERROR",
        userMessage: "Błąd wysyłania eventów analitycznych",
        meta: { batchSize: batch.length },
      });
    }
  }

  isProcessing = false;
};

if (typeof window !== "undefined") {
  setInterval(() => {
    if (eventQueue.length > 0) void processQueue();
  }, BATCH_INTERVAL);
}

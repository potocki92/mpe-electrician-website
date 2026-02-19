import { sendBatch } from "@/lib/analytics/core/sender";
import { createAppError } from "@/lib/error/error.utils";

import { TrackEventPayload } from "../core/types";

const eventQueue: TrackEventPayload[] = [];
let isProcessing = false;

const BATCH_INTERVAL = 2000;
const MAX_BATCH = 10;
const MAX_QUEUE = 500;

/**
 * Dodaje event do kolejki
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

const processQueue = async () => {
  if (isProcessing) return;
  isProcessing = true;

  while (eventQueue.length > 0) {
    const batch = eventQueue.splice(0, MAX_BATCH);
    console.log("Sending analytics batch", batch);
    try {
      await sendBatch(batch, {} as any)
    } catch {
      eventQueue.unshift(...batch);
      createAppError({
        code: "ANALYTICS_ERROR",
        userMessage: "Błąd wysyłania eventów analitycznych",
        meta: { batch },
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

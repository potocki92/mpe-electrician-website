import { ErrorCode } from "@/lib/error/error.types";
import { createAppError } from "@/lib/error/error.utils";

import { sendBatch } from "../core/sender";
import { TrackEventPayload } from "../core/types";

const eventQueue: TrackEventPayload[] = [];
let isProcessing = false;

const BATCH_INTERVAL = 2000;
const MAX_BATCH = 10;
const MAX_QUEUE = 500;

/**
 * Przetwarza kolejkę w batchach
 */
export const processQueue = async () => {
  if (isProcessing) return;
  isProcessing = true;

  while (eventQueue.length > 0) {
    const batch = eventQueue.splice(0, MAX_BATCH);
    try {
      await sendBatch(batch);
    } catch (err) {
      // push batch z powrotem do kolejki
      eventQueue.unshift(...batch);

      createAppError({
        code: ErrorCode.ANALYTICS_ERROR,
        message: (err as any)?.message,
        userMessage: "Błąd wysyłania eventów analitycznych",
        meta: { batch },
      });
    }
  }

  isProcessing = false;
};

/**
 * Dodaje event do kolejki
 */
export const enqueueEvent = (payload: TrackEventPayload) => {
  if (eventQueue.length >= MAX_QUEUE) {
    createAppError({
      code: ErrorCode.ANALYTICS_ERROR,
      userMessage: "Kolejka eventów pełna, event odrzucony",
      meta: { payload },
    });
    return;
  }

  eventQueue.push(payload);
};

/** Automatyczne przetwarzanie co BATCH_INTERVAL */
setInterval(() => {
  if (eventQueue.length > 0) void processQueue();
}, BATCH_INTERVAL);
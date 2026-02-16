import { sendBatch } from "./sender";
import { TrackEventPayload } from "./types";

/** Queue for pending analytics events */
const eventQueue: TrackEventPayload[] = [];
let isProcessing = false;

/** Max batch interval */
const BATCH_INTERVAL = 2000;

/**
 * Processes the event queue in batches
 */
export const processQueue = async () => {
  if (isProcessing) return;
  isProcessing = true;

  while (eventQueue.length > 0) {
    const batch = eventQueue.splice(0, 10);
    try {
      await sendBatch(batch);
    } catch (err) {
      console.error("[Analytics] sendBatch failed", err);
      // opcjonalnie: push batch z powrotem do kolejki
      eventQueue.unshift(...batch);
    }
  }

  isProcessing = false;
};

/** Adds an event to the queue and triggers processing */
export const enqueueEvent = (payload: TrackEventPayload) => {
  eventQueue.push(payload);
  void processQueue();
};

/** Automatic interval processing */
setInterval(() => {
  if (eventQueue.length > 0) void processQueue();
}, BATCH_INTERVAL);

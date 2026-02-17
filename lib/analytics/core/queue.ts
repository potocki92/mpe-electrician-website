import { TrackEventPayload } from "./types";

export type SenderFn = (events: TrackEventPayload[]) => Promise<void>;

const eventQueue: TrackEventPayload[] = [];
let isProcessing = false;

const BATCH_SIZE = 10;
const BATCH_INTERVAL = 2000;

let sender: SenderFn | null = null;

/**
 * Registers sender implementation (server-only)
 */
export const registerSender = (fn: SenderFn) => {
  sender = fn;
};

/**
 * Adds event to queue
 */
export const enqueueEvent = (payload: TrackEventPayload) => {
  eventQueue.push(payload);
  void processQueue();
};

const processQueue = async () => {
  if (isProcessing || !sender) return;
  isProcessing = true;

  while (eventQueue.length > 0) {
    const batch = eventQueue.splice(0, BATCH_SIZE);
    try {
      await sender(batch);
    } catch {
      eventQueue.unshift(...batch);
      break;
    }
  }

  isProcessing = false;
};

setInterval(() => {
  if (eventQueue.length > 0) void processQueue();
}, BATCH_INTERVAL);
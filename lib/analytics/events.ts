import { enqueueEvent } from "./queue";
import { TrackEventPayload } from "./types";

/**
 * Adds an analytics event to the queue
 */
export const trackEvent = (payload: TrackEventPayload) => {
  try {
    enqueueEvent(payload);
  } catch (err) {
    console.error("[Analytics] trackEvent failed", err);
  }
};

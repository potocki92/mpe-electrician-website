import { TrackEventPayload } from "./types";
import { enqueueEvent } from "./queue";

/**
 * Adds an analytics event to the queue
 */
export const trackEvent = (payload: TrackEventPayload): void => {
  enqueueEvent(payload);
};

import { enqueueEvent } from "./queue";
import { TrackEventPayload } from "./types";

/**
 * Public API for tracking analytics event
 */
export const trackEvent = (payload: TrackEventPayload) => {
  enqueueEvent(payload);
};
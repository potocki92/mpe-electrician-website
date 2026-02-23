import { createAppError } from "@/lib/error/error.utils";

import { TrackEventPayload } from "../core/types";

import { enqueueEvent } from "./queue.client";
import { getSessionId } from "./session.client";

/**
 * Publiczna funkcja do trackowania eventów po stronie klienta
 */
export const trackEvent = (payload: TrackEventPayload) => {
  try {
    const sessionId = getSessionId();
    enqueueEvent({ ...payload, sessionId });
  } catch (err) {
    createAppError({
      code: "ANALYTICS_ERROR",
      message: err instanceof Error ? err.message : "Unknown analytics queue error",
      userMessage: "Nie udało się dodać eventu do kolejki",
      meta: { payload },
    });
  }
};

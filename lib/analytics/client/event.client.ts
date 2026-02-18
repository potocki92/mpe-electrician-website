import { ErrorCode } from "@/lib/error/error.types";
import { createAppError } from "@/lib/error/error.utils";

import { TrackEventPayload } from "../core/types";

import { enqueueEvent } from "./queue.client";

/**
 * Publiczna funkcja do trackowania eventów po stronie klienta
 */
export const trackEvent = (payload: TrackEventPayload) => {
  try {
    enqueueEvent(payload);
  } catch (err) {
    createAppError({
      code: ErrorCode.ANALYTICS_ERROR,
      message: (err as any)?.message,
      userMessage: "Nie udało się dodać eventu do kolejki",
      meta: { payload },
    });
  }
};
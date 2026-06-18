import { createAppError } from "@/lib/error/error.utils";

import { TrackEventPayload } from "../core/types";

import { hasAnalyticsConsent } from "./consent.client";
import { enqueueEvent } from "./queue.client";
import { getSessionId } from "./session.client";
import { pushEventToDataLayer } from "./tracking.client";

/**
 * Rejestruje zdarzenie analityczne po stronie klienta i dokleja identyfikator sesji.
 *
 * Zdarzenia są kolejkowane wyłącznie po wyrażeniu zgody RODO (`hasAnalyticsConsent`).
 *
 * @param payload - Dane zdarzenia zgodne z kontraktem TrackEventPayload.
 */
export const trackEvent = (payload: TrackEventPayload) => {
  if (!hasAnalyticsConsent()) return;

  try {
    const sessionId = getSessionId();
    enqueueEvent({ ...payload, sessionId });
    pushEventToDataLayer(payload);
  } catch (err) {
    createAppError({
      code: "ANALYTICS_ERROR",
      message: err instanceof Error ? err.message : "Unknown analytics queue error",
      userMessage: "Nie udało się dodać eventu do kolejki",
      meta: { payload },
    });
  }
};

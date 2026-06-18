import { TrackEventPayload, TrackEventWithGeo } from "../core/types";
import { getDeviceType } from "../utils";

/**
 * Dodatkowe opcje wzbogacania zdarzenia serwerowego.
 */
export interface EnrichServerEventOptions {
  sessionId?: string;
  userAgent?: string;
}

/**
 * Wzbogaca pojedyncze zdarzenie serwerowe o `sessionId`, `device`, `geo` i `timestamp`.
 *
 * @param payload - Bazowy payload zdarzenia.
 * @param options - Opcjonalny kontekst żądania (np. user-agent, sessionId).
 * @returns Wzbogacony payload gotowy do zapisu.
 */
export const enrichServerEvent = (
  payload: TrackEventPayload,
  options?: EnrichServerEventOptions,
): TrackEventWithGeo => {
  const sessionId = options?.sessionId ?? payload.sessionId ?? "anonymous";

  return {
    ...payload,
    sessionId,
    device: getDeviceType(options?.userAgent),
    geo: {
      country: "unknown",
      region: "unknown",
      city: "unknown",
    },
    timestamp: new Date().toISOString(),
  };
};

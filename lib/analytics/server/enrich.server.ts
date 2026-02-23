import { TrackEventPayload, TrackEventWithGeo } from "../core/types";
import { getDeviceType } from "../utils";

export const enrichServerEvent = (
  payload: TrackEventPayload,
  options?: { sessionId?: string; userAgent?: string }
): TrackEventWithGeo => {
  const sessionId = options?.sessionId ?? payload.sessionId ?? "::1";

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

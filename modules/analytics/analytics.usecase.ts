import { TrackEventPayload } from "@/lib/analytics/core/types";
import { trackServerEvent } from "@/lib/analytics/server/tracking.server";
import { createAppError } from "@/lib/error/error.utils";

/**
 * Zapisuje batch zdarzeń analitycznych po stronie serwera.
 *
 * Use case opakowuje wywołanie `trackServerEvent` dla trybu `BULK_EVENTS`
 * i zapewnia spójne mapowanie błędów do warstwy aplikacyjnej.
 *
 * @param events - Lista zdarzeń do utrwalenia.
 * @param sessionId - Identyfikator sesji powiązanej z wydarzeniami.
 * @returns Obiekt potwierdzający poprawny tracking.
 * @throws AppError Gdy zapis analityki nie powiedzie się.
 */
export async function trackAnalyticsUseCase(
  events: TrackEventPayload[],
  sessionId: string,
) {
  try {
    await trackServerEvent("BULK_EVENTS", { sessionId, events });
    return { tracked: true };
  } catch (err: unknown) {
    throw createAppError({
      registryKey: "ANALYTICS_ERROR",
      message: err instanceof Error ? err.message : undefined,
      meta: { events, sessionId },
    });
  }
}

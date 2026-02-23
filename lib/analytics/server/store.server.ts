import { createAppError } from "@/lib/error/error.utils";

import { TrackEventWithGeo } from "../core/types";

import { storeAnalyticsEvents } from "./analytics.server";

/**
 * Utrwala zdarzenia analityczne i mapuje błędy bazy danych na błąd aplikacyjny.
 *
 * @param events - Wzbogacone zdarzenia przeznaczone do zapisu.
 * @returns Promise zakończony po udanym zapisie.
 * @throws AppError z kodem `ANALYTICS_ERROR` przy niepowodzeniu inserta.
 */
export const storeAnalyticsBackend = async (
  events: TrackEventWithGeo[],
): Promise<void> => {
  try {
    await storeAnalyticsEvents(events);
  } catch (err: unknown) {
    throw createAppError({
      code: "ANALYTICS_ERROR",
      message: err instanceof Error ? err.message : undefined,
      meta: { events },
    });
  }
};

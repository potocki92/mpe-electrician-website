import { createAppError } from "@/lib/error/error.utils";

import { enrichEventsWithGeo } from "./enrich";
import { GeoInfo, TrackEventPayload, TrackEventWithGeo } from "./types";

const MAX_RETRIES = 3;
const RETRY_DELAY = 500;

let senderFn: ((events: TrackEventWithGeo[]) => Promise<void>) | null = null;

/**
 * Rejestruje funkcję transportową odpowiedzialną za wysyłkę wzbogaconych zdarzeń.
 *
 * @param fn - Asynchroniczna implementacja sendera (np. API route, server action).
 */
export const registerSender = (
  fn: (events: TrackEventWithGeo[]) => Promise<void>,
): void => {
  senderFn = fn;
};

/**
 * Wysyła batch zdarzeń po wcześniejszym wzbogaceniu o kontekst geograficzny.
 *
 * @param events - Surowe zdarzenia do wysyłki.
 * @param geo - Dane geograficzne przypisywane do każdego zdarzenia.
 * @param attempt - Numer bieżącej próby wysyłki (używane wewnętrznie do retry).
 * @returns Promise zakończony po udanej wysyłce lub raportowaniu błędu końcowego.
 */
export const sendBatch = async (
  events: TrackEventPayload[],
  geo: GeoInfo,
  attempt = 1,
  shouldSend: () => boolean = () => true,
): Promise<void> => {
  if (!events.length || !shouldSend()) return;

  if (!senderFn) {
    createAppError({
      code: "ANALYTICS_ERROR",
      message: "No analytics sender registered",
      userMessage: "Analytics sender not initialized",
    });
    throw new Error("Analytics sender not initialized");
  }

  const enriched: TrackEventWithGeo[] = enrichEventsWithGeo(events, geo);

  try {
    await senderFn(enriched);
  } catch (err: unknown) {
    if (attempt < MAX_RETRIES) {
      await new Promise((res) => setTimeout(res, RETRY_DELAY));
      return sendBatch(events, geo, attempt + 1, shouldSend);
    }

    // Wszystkie próby wyczerpane. Logujemy błąd i rzucamy go dalej, aby warstwa
    // kolejki mogła zachować batch do ponowienia w kolejnym cyklu (zamiast cicho
    // gubić zdarzenia).
    throw createAppError({
      code: "ANALYTICS_ERROR",
      message: err instanceof Error ? err.message : undefined,
      userMessage: "Nie udało się wysłać batcha eventów",
      meta: { attempt, batchSize: events.length },
      log: true,
    });
  }
};

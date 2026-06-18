import { enrichEventsWithGeo } from "@/lib/analytics/core/enrich";
import { sendBatch } from "@/lib/analytics/core/sender";
import { AnalyticsAPI } from "@/lib/api/types";
import { createAppError } from "@/lib/error/error.utils";

import { GeoInfo, TrackEventPayload } from "../core/types";

const eventQueue: TrackEventPayload[] = [];
let isProcessing = false;

const BATCH_INTERVAL = 2000;
const MAX_BATCH = 10;
const MAX_QUEUE = 500;

const UNKNOWN_GEO: GeoInfo = {
  country: "unknown",
  region: "unknown",
  city: "unknown",
};

/**
 * Dodaje zdarzenie analityczne do kolejki w pamięci i inicjuje przetwarzanie.
 *
 * @param payload - Dane zdarzenia do dodania do kolejki.
 */
export const enqueueEvent = (payload: TrackEventPayload) => {
  if (eventQueue.length >= MAX_QUEUE) {
    createAppError({
      code: "ANALYTICS_ERROR",
      userMessage: "Kolejka eventów pełna, event odrzucony",
      meta: { payload },
      log: true,
    });
    return;
  }

  eventQueue.push(payload);
  void processQueue();
};

/**
 * Przetwarza kolejkę zdarzeń partiami i wysyła je przez warstwę core.
 *
 * Funkcja pilnuje, aby tylko jedno przetwarzanie działało równolegle.
 * W przypadku błędu zwraca batch na początek kolejki i przerywa bieżący cykl —
 * ponowna próba nastąpi w kolejnym interwale (uniknięcie ciasnej pętli retry).
 */
const processQueue = async () => {
  if (isProcessing) return;
  isProcessing = true;

  while (eventQueue.length > 0) {
    const batch = eventQueue.splice(0, MAX_BATCH);

    try {
      await sendBatch(batch, UNKNOWN_GEO);
    } catch {
      // sendBatch loguje już szczegóły błędu po wyczerpaniu prób.
      eventQueue.unshift(...batch);
      break;
    }
  }

  isProcessing = false;
};

/**
 * Wymusza natychmiastowe wysłanie zalegających zdarzeń przez `navigator.sendBeacon`.
 *
 * Używane przy chowaniu/zamknięciu karty, gdy zwykły `fetch` mógłby nie zdążyć.
 * Zdarzenia są wzbogacane o domyślne geo (serwer i tak nadpisuje geo z nagłówków
 * żądania). Po udanym beaconie kolejka jest czyszczona, aby uniknąć duplikatów.
 */
const flushWithBeacon = () => {
  if (eventQueue.length === 0) return;
  if (typeof navigator === "undefined" || !navigator.sendBeacon) return;

  const enriched = enrichEventsWithGeo(eventQueue, UNKNOWN_GEO);
  const blob = new Blob([JSON.stringify(enriched)], {
    type: "application/json",
  });

  const ok = navigator.sendBeacon(AnalyticsAPI.endpoint, blob);
  if (ok) {
    eventQueue.length = 0;
  }
};

if (typeof window !== "undefined") {
  setInterval(() => {
    if (eventQueue.length > 0) void processQueue();
  }, BATCH_INTERVAL);

  // Najpewniejszy moment na flush przed odejściem użytkownika.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushWithBeacon();
  });
  // Fallback dla przeglądarek/scenariuszy bez visibilitychange (bfcache, mobile).
  window.addEventListener("pagehide", flushWithBeacon);
}

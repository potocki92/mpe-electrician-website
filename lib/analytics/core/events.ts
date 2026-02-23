import { enqueueEvent } from "./queue";
import { TrackEventPayload } from "./types";

/**
 * Publiczny punkt wejścia do rejestrowania pojedynczego zdarzenia analitycznego.
 *
 * Funkcja jest celowo lekka: deleguje payload bezpośrednio do warstwy kolejki,
 * dzięki czemu wywołanie pozostaje szybkie i nieblokujące.
 *
 * @param payload - Obiekt zdarzenia zgodny z kontraktem `TrackEventPayload`.
 */
export const trackEvent = (payload: TrackEventPayload): void => {
  enqueueEvent(payload);
};

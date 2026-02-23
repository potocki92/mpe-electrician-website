import { TrackEventPayload, SenderFn } from "./types";

const eventQueue: TrackEventPayload[] = [];
let isProcessing = false;

const BATCH_SIZE = 10;
const BATCH_INTERVAL = 2000;

let sender: SenderFn | null = null;

/**
 * Rejestruje funkcję wysyłającą batch zdarzeń do warstwy transportowej.
 *
 * @param fn - Implementacja sendera przyjmująca tablicę zdarzeń.
 */
export const registerSender = (fn: SenderFn): void => {
  sender = fn;
};

/**
 * Dodaje zdarzenie do kolejki i inicjuje próbę przetworzenia.
 *
 * @param payload - Zdarzenie przeznaczone do kolejkowania.
 */
export const enqueueEvent = (payload: TrackEventPayload): void => {
  eventQueue.push(payload);
  void processQueue();
};

/**
 * Przetwarza kolejkę w trybie sekwencyjnym, wysyłając zdarzenia partiami.
 *
 * W przypadku błędu sendera przywraca nieprzesłany batch na początek kolejki,
 * co pozwala ponowić wysyłkę w kolejnym cyklu.
 */
const processQueue = async (): Promise<void> => {
  if (isProcessing || !sender) return;
  isProcessing = true;

  while (eventQueue.length > 0) {
    const batch = eventQueue.splice(0, BATCH_SIZE);
    try {
      await sender(batch);
    } catch {
      eventQueue.unshift(...batch);
      break;
    }
  }

  isProcessing = false;
};

setInterval(() => {
  if (eventQueue.length > 0) void processQueue();
}, BATCH_INTERVAL);

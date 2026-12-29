/**
 * Centralny rejestr kontraktów API.
 *
 * Każdy namespace definiuje:
 * - `Request` — kształt payloadu wysyłanego do endpointu,
 * - `Response` — kształt danych zwracanych przez endpoint,
 * - `endpoint` — ścieżkę HTTP używaną przez klienta.
 */

import type { ContactFormValues } from "@/components/features/contact/contact_form/types";

import { TrackEventWithGeo } from "../analytics/core/types";

/**
 * Ujednolicony format odpowiedzi używany przez klienta API.
 *
 * @template T Typ danych zwracanych w gałęzi sukcesu.
 */
export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string; code?: string };

/** Kontrakt endpointu formularza kontaktowego. */
export namespace ContactAPI {
  /** Payload wysyłany do `/api/contact`. */
  export type Request = ContactFormValues;
  /** Odpowiedź z nowo utworzonym leadem. */
  export type Response = { success: true; contactId: string; duplicate?: boolean };
  /** Ścieżka endpointu API. */
  export const endpoint = "/api/contact";
}

/** Kontrakt endpointu powiadomień o nowym leadzie. */
export namespace NotificationAPI {
  /** Payload wysyłany do `/api/notifications/send`. */
  export type Request = { leadId: string; serviceNames: string[] };
  /** Brak payloadu w odpowiedzi. */
  export type Response = null;
  /** Ścieżka endpointu API. */
  export const endpoint = "/api/notifications/send";
}

/** Kontrakt endpointu śledzenia zdarzeń analitycznych. */
export namespace AnalyticsAPI {
  /** Lista zdarzeń do zapisania po stronie backendu. */
  export type Request = TrackEventWithGeo[];
  /** Brak payloadu w odpowiedzi. */
  export type Response = null;
  /** Ścieżka endpointu API. */
  export const endpoint = "/api/analytics";
}

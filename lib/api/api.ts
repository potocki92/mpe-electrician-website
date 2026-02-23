import { httpClient } from "./httpClient";
import { ContactAPI, NotificationAPI, AnalyticsAPI, ApiResponse } from "./types";

/**
 * Wysyła formularz kontaktowy do endpointu kontaktu.
 *
 * @param data Dane formularza zgodne z kontraktem `ContactAPI.Request`.
 * @param sessionId Opcjonalny identyfikator sesji przekazywany w nagłówku `x-session-id`.
 * @returns Ustandaryzowana odpowiedź API z identyfikatorem utworzonego leada.
 */
export const submitContact = (
  data: ContactAPI.Request,
  sessionId?: string,
): Promise<ApiResponse<ContactAPI.Response>> =>
  httpClient<ContactAPI.Response>(ContactAPI.endpoint, {
    method: "POST",
    headers: sessionId ? { "x-session-id": sessionId } : undefined,
    body: data,
  });

/**
 * Wysyła powiadomienie o nowym leadzie.
 *
 * @param data Payload powiadomienia (`leadId`, `serviceNames`).
 * @returns Ustandaryzowana odpowiedź API.
 */
export const sendNotification = (
  data: NotificationAPI.Request
): Promise<ApiResponse<NotificationAPI.Response>> =>
  httpClient<NotificationAPI.Response>(NotificationAPI.endpoint, {
    method: "POST",
    body: data,
  });

/**
 * Przesyła batch zdarzeń analitycznych do backendu.
 *
 * @param events Lista zdarzeń zgodnych z `AnalyticsAPI.Request`.
 * @returns Ustandaryzowana odpowiedź API.
 */
export const sendAnalytics = (
  events: AnalyticsAPI.Request
): Promise<ApiResponse<AnalyticsAPI.Response>> =>
  httpClient<AnalyticsAPI.Response>(AnalyticsAPI.endpoint, {
    method: "POST",
    body: events,
  });

import { TrackEventPayload } from "../core/types";

/** Zbiór dozwolonych kluczy zdarzeń serwerowych. */
export type ServerEventKey =
  | "ORDER_COMPLETED"
  | "CONTACT_FORM_SENT"
  | "ADMIN_LOGIN_SUCCESS"
  | "BULK_EVENTS";

/**
 * Rejestr fabryk payloadów dla pojedynczych zdarzeń serwerowych.
 *
 * Klucz `BULK_EVENTS` jest obsługiwany osobną ścieżką i celowo nie występuje
 * w tej mapie.
 */
export const SERVER_EVENT_REGISTRY: Record<
  Exclude<ServerEventKey, "BULK_EVENTS">,
  () => TrackEventPayload
> = {
  ORDER_COMPLETED: () => ({ event: "order_completed", page: "server_action" }),
  CONTACT_FORM_SENT: () => ({
    event: "contact_form_success",
    page: "contact_api",
  }),
  ADMIN_LOGIN_SUCCESS: () => ({ event: "admin_auth", page: "login_page" }),
};

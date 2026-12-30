/** Typy zdarzeń wspieranych po stronie klienta. */
export type AnalyticsEvent =
  | "phone_click" | "whatsapp_click" | "form_started" | "form_details" | "form_contact" | "form_completed"
  | "page_view"
  | "cta_click"
  | "drawer_open"
  | "form_submit";

/** Reprezentuje znormalizowane dane geolokalizacyjne. */
export type GeoInfo = {
  country: string;
  region: string;
  city: string;
};

/**
 * Bazowy kontrakt pól współdzielonych przez wszystkie payloady analityczne.
 */
interface BasePayload {
  page?: string;
  device?: "mobile" | "desktop";
  sessionId?: string;
  /** Stable UUID assigned before enqueueing, reused for retries. */
  eventId?: string;
}

/** Payload zdarzenia odsłony strony. */
export interface PageViewPayload extends BasePayload {
  event: "page_view";
  page: string;
}

/** Payload zdarzenia kliknięcia CTA. */
export interface CtaClickPayload extends BasePayload {
  event: "cta_click";
  ctaId: string;
}

/** Payload zdarzenia otwarcia panelu/drawera. */
export interface DrawerOpenPayload extends BasePayload {
  event: "drawer_open";
  drawerId: string;
}

/** Payload zdarzenia wysłania formularza. */
export interface FormSubmitPayload extends BasePayload {
  event: "form_submit";
  formId: string;
}

/** Payload zdarzeń generowanych natywnie po stronie serwera. */
export interface ServerEventPayload extends BasePayload {
  event: "order_completed" | "contact_form_success" | "admin_auth";
  page: string;
}

/** Union wszystkich payloadów przyjmowanych przez pipeline trackingowy. */
export type TrackEventPayload =
  | (BasePayload & {event:"phone_click" | "whatsapp_click"})
  | (BasePayload & {event:"form_started" | "form_details" | "form_contact" | "form_completed"; flowId:string})
  | PageViewPayload
  | CtaClickPayload
  | DrawerOpenPayload
  | FormSubmitPayload
  | ServerEventPayload;

/** Payload zdarzenia wzbogacony o geo i timestamp. */
export type TrackEventWithGeo = TrackEventPayload & {
  geo: GeoInfo;
  timestamp: string;
};

/**
 * Uproszczony format zdarzenia używany pomocniczo w wybranych miejscach aplikacji.
 */
export type TrackEvent = {
  event: string;
  page?: string;
  device?: string;
  sessionId?: string;
  timestamp?: string;
};

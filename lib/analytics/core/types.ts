export type AnalyticsEvent =
  | "page_view"
  | "cta_click"
  | "drawer_open"
  | "form_submit";

export type GeoInfo = {
  country: string;
  region: string;
  city: string;
};

interface BasePayload {
  page?: string;
  device?: "mobile" | "desktop";
  sessionId?: string;
}

export interface PageViewPayload extends BasePayload {
  event: "page_view";
  page: string;
}

export interface CtaClickPayload extends BasePayload {
  event: "cta_click";
  ctaId: string;
}

export interface DrawerOpenPayload extends BasePayload {
  event: "drawer_open";
  drawerId: string;
}

export interface FormSubmitPayload extends BasePayload {
  event: "form_submit";
  formId: string;
}

export interface ServerEventPayload extends BasePayload {
  event: "order_completed" | "contact_form_success" | "admin_auth";
  page: string;
}

export type TrackEventPayload =
  | PageViewPayload
  | CtaClickPayload
  | DrawerOpenPayload
  | FormSubmitPayload
  | ServerEventPayload;

export type TrackEventWithGeo = TrackEventPayload & {
  geo: GeoInfo;
  timestamp: string;
};

export type TrackEvent = {
  event: string;
  page?: string;
  device?: string;
  sessionId?: string;
  timestamp?: string;
};

export type SenderFn = (events: TrackEventPayload[]) => Promise<void>;

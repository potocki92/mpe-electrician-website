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

export interface PageViewPayload {
  event: "page_view";
  page: string;
  device?: "mobile" | "desktop";
}

export interface CtaClickPayload {
  event: "cta_click";
  ctaId: string;
  page?: string;
  device?: "mobile" | "desktop";
}

export interface DrawerOpenPayload {
  event: "drawer_open";
  drawerId: string;
  page?: string;
  device?: "mobile" | "desktop";
}

export interface FormSubmitPayload {
  event: "form_submit";
  formId: string;
  page?: string;
  device?: "mobile" | "desktop";
  sessionId?: string;
}
export type TrackEventPayload =
  | PageViewPayload
  | CtaClickPayload
  | DrawerOpenPayload
  | FormSubmitPayload;

export type TrackEventWithGeo = TrackEventPayload & {
  geo?: GeoInfo;
}

export type TrackEvent = {
  event: string;
  page?: string;
  device?: string;
  sessionId?: string;
  timestamp?: string;
}
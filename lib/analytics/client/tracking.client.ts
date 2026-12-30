"use client";

import { hasAnalyticsConsent } from "./consent.client";
import { StepConfig } from "@/components/layout/step/types/form_step_config";

import { TrackEventPayload } from "../core/types";

/** Mapowanie wewnętrznych typów zdarzeń na nazwy zdarzeń w GTM/GA4. */
const GA_EVENT_NAMES: Record<TrackEventPayload["event"], string> = {
  phone_click: "phone_click",
  whatsapp_click: "whatsapp_click",
  form_started: "contact_started",
  form_details: "contact_details",
  form_contact: "contact_last_step",
  form_completed: "contact_completed",
  page_view: "page_view",
  cta_click: "select_content",
  drawer_open: "drawer_open",
  form_submit: "form_submit",
  order_completed: "purchase",
  contact_form_success: "generate_lead",
  admin_auth: "login",
};

/**
 * Wypycha zdarzenie analityczne do `dataLayer` (GTM/GA4), o ile jest dostępny.
 *
 * Działa równolegle do własnego pipeline'u analitycznego — pozwala korzystać
 * z GTM/GA4 bez duplikowania logiki śledzenia w komponentach.
 *
 * @param payload - To samo zdarzenie, które trafia do własnej kolejki analityki.
 */
export const pushEventToDataLayer = (payload: TrackEventPayload): void => {
  if (typeof window === "undefined" || !hasAnalyticsConsent() || !window.dataLayer) return;

  const { event, ...params } = payload;
  if ("flowId" in params) Reflect.deleteProperty(params,"flowId");
  window.dataLayer.push({ event: GA_EVENT_NAMES[event] ?? event, ...params });
};

/**
 * Wysyła informację o wyświetleniu kroku formularza kontaktowego do GTM dataLayer.
 *
 * @param step - Konfiguracja aktualnie wyświetlanego kroku formularza.
 */
export const trackContactStep = (step: StepConfig): void => {
  if (typeof window === "undefined" || !hasAnalyticsConsent()) return;
  window.dataLayer?.push({
    event: "contact_step_view",
    step: step.step,
  });
};

/**
 * Wysyła informację o poprawnym wysłaniu formularza kontaktowego do GTM dataLayer.
 */
export const trackContactSubmit = (): void => {
  if (typeof window === "undefined" || !hasAnalyticsConsent()) return;
  window.dataLayer?.push({
    event: "contact_submit_success",
  });
};

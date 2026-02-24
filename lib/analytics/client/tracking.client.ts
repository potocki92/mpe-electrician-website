"use client";

import { StepConfig } from "@/components/layout/step/types/form_step_config";

/**
 * Wysyła informację o wyświetleniu kroku formularza kontaktowego do GTM dataLayer.
 *
 * @param step - Konfiguracja aktualnie wyświetlanego kroku formularza.
 */
export const trackContactStep = (step: StepConfig): void => {
  window.dataLayer?.push({
    event: "contact_step_view",
    step,
  });
};

/**
 * Wysyła informację o poprawnym wysłaniu formularza kontaktowego do GTM dataLayer.
 */
export const trackContactSubmit = (): void => {
  window.dataLayer?.push({
    event: "contact_submit_success",
  });
};

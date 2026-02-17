"use client";

import { StepConfig } from "@/types/form-steps";

/**
 * Pushes contact step view to GTM dataLayer
 */
export const trackContactStep = (step: StepConfig): void => {
  window.dataLayer?.push({
    event: "contact_step_view",
    step,
  });
};

/**
 * Pushes successful contact form submission to GTM dataLayer
 */
export const trackContactSubmit = (): void => {
  window.dataLayer?.push({
    event: "contact_submit_success",
  });
};
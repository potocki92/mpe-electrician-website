import { StepConfig } from "@/types/form-steps";

/**
 * Tracks a contact step view in dataLayer.
 */
export const trackContactStep = (step: StepConfig): void => {
  if (typeof window === "undefined") return;
  window.dataLayer?.push({ event: "contact_step_view", step });
};

/**
 * Tracks a successful contact form submission.
 */
export const trackContactSubmit = (): void => {
  if (typeof window === "undefined") return;
  window.dataLayer?.push({ event: "contact_submit_success" });
};

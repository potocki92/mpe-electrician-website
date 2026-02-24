import type { ReactNode } from "react";

import type { ContactFormData } from "@/types/types";

/**
 * Treści UI pojedynczego kroku formularza kontaktowego.
 */
export interface StepUi {
  title: string;
  subtitle: string;
  nextLabel?: string;
  submitLabel?: string;
}

/**
 * Konfiguracja kroku formularza kontaktowego wykorzystywana przez analytics i rendering.
 */
export interface StepConfig {
  step: number;
  fields: (keyof ContactFormData)[];
  component: () => ReactNode;
  ui: StepUi;
}

import { ReactNode } from "react";

import { ContactFormData } from "./types";

export interface StepUI {
  title: string;
  subtitle: string;
  nextLabel?: string;
  submitLabel?: string;
}
export interface StepConfig {
  step: number;
  fields: (keyof ContactFormData)[];
  component: () => ReactNode;

  ui: StepUI;
}

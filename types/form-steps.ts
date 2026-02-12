import { ReactNode } from "react";
import { FieldErrors, UseFormRegister } from "react-hook-form";

import { ContactFormData } from "./types";

export interface StepUI {
  title: string;
  subtitle: string;
  nextLabel?: string;
  submitLabel?: string;
}
export interface StepConfig {
  step: number;
  fields: ContactFormData[];
  component: (props: {
    register: UseFormRegister<ContactFormData>;
    errors?: FieldErrors<ContactFormData>;
  }) => ReactNode;

  ui: StepUI;
}

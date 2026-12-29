import { useFormContext } from "react-hook-form";

import { ContactStep } from "@/components/features/contact/contact_form/steps/contact_step";
import type { ContactFormData } from "@/components/features/contact/contact_form/types";
import { StepConfig } from "@/components/layout/step/types/form_step_config";
import {
  RawStepConfig,
  SectionHeaderContent,
} from "@/types/types";

import { REGISTRATION_STEPS } from "./steps";

export const CONTACT_STEPS_CONFIG: StepConfig[] = REGISTRATION_STEPS.map((step) => ({
  step: step.id,
  fields: step.fields.map((f) => f.name as keyof ContactFormData),
  component: () => <ContactStepWrapper step={step} />,
  ui: {
    title: step.title,
    subtitle: step.description,
    nextLabel: "nextLabel" in step.ui ? step.ui.nextLabel : undefined,
    submitLabel: "submitLabel" in step.ui ? step.ui.submitLabel : undefined,
  },
}));

const ContactStepWrapper = ({ step }: { step: RawStepConfig }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext<ContactFormData>();
  return (
    <ContactStep
      fields={step.fields}
      legend={step.legend}
      title={step.title}
      description={step.description}
      register={register}
      errors={errors}
    />
  );
};
export const CONTACT_CONTENT: SectionHeaderContent = {
  badge: "Kontakt",
  title: "Opowiedz mi, co jest do zrobienia",
  highlightedWord: "do zrobienia",
  description:
    "Wybierz zakres prac i zostaw kontakt. Ustalimy szczegóły, możliwy termin i wycenę bez zobowiązań.",
};

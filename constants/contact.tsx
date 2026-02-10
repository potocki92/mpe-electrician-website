import { ContactStep } from "@/components/organisms/contact-form/steps/ContactStep";
import { ContactFormData, RawStepConfig, SectionHeaderContent, StepConfig } from "@/types/types";

import { STEPS_CONFIG } from "./steps";

export const CONTACT_STEPS_CONFIG: StepConfig[] = (STEPS_CONFIG as unknown as RawStepConfig[]).map(
  (config): StepConfig => ({
    step: config.id,
    fields: config.fields.map((f) => f.name as keyof ContactFormData),
    component: () => <ContactStep config={config} />,
    ui: {
      title: config.title,
      subtitle: config.description,
      nextLabel: config.ui.nextLabel,
      submitLabel: config.ui.submitLabel,
    },
  })
);

export const CONTACT_CONTENT: SectionHeaderContent = {
  badge: "Kontakt",
  title: "Zaprojektujmy Twoją oszczędną instalację",
  highlightedWord: "oszczędną instalację",
  description:
    "Odpowiedz na kilka pytań, a przygotuję darmową i niezobowiązującą wycenę w 24h.",
};

export enum Steps {
  SERVICES = 1,
  DETAILS = 2,
  CONTACT = 3,
}

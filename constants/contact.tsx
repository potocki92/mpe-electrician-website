import { useFormContext } from "react-hook-form";

import { ContactStep } from "@/components/organisms/contact-form/steps/ContactStep";
import {
  ContactFormData,
  RawStepConfig,
  SectionHeaderContent,
  StepConfig,
} from "@/types/types";

// import { STEPS_RAW } from "./steps";

// export const CONTACT_STEPS_CONFIG: StepConfig[] = STEPS_RAW.map((step) => ({
//   step: step.id,
//   fields: step.fields.map((f) => f.name as keyof ContactFormData),
//   component: () => <ContactStepWrapper step={step} />,
//   ui: {
//     title: step.title,
//     subtitle: step.description,
//     nextLabel: "nextLabel" in step.ui ? step.ui.nextLabel : undefined,
//     submitLabel: "submitLabel" in step.ui ? step.ui.submitLabel : undefined,
//   },
// }));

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
  title: "Zaprojektujmy Twoją oszczędną instalację",
  highlightedWord: "oszczędną instalację",
  description:
    "Odpowiedz na kilka pytań, a przygotuję darmową i niezobowiązującą wycenę w 24h.",
};

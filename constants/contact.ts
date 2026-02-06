import {
  StepOne,
  StepThree,
  StepTwo,
} from "@/components/organisms/contact-form/steps";
import { StepConfig, SectionHeaderContent } from "@/types/types";
export enum ContactStep {
  SERVICES = 1,
  DETAILS = 2,
  CONTACT = 3,
}
export const CONTACT_STEPS_CONFIG: StepConfig[] = [
  {
    step: ContactStep.SERVICES,
    component: StepOne,
    fields: ["clientType", "services", "location"],
    ui: {
      title: "W czym możemy pomóc?",
      subtitle: "Wybierz zakres prac i lokalizację",
      nextLabel: "⏱ Wstępna wycena w 24h",
    },
  },
  {
    step: ContactStep.DETAILS,
    component: StepTwo,
    fields: ["timeline", "preferredDate", "message", "attachments"],
    ui: {
      title: "Opisz szczegóły",
      subtitle: "Im więcej informacji, tym dokładniejsza wycena",
      nextLabel: "✔ Już prawie gotowe",
    },
  },
  {
    step: ContactStep.CONTACT,
    component: StepThree,
    fields: ["name", "email", "phone", "privacyPolicy"],
    ui: {
      title: "Dane kontaktowe",
      subtitle: "Oddzwonimy lub napiszemy w ciągu 24h",
      submitLabel: "Zamawiam bezpłatną wycenę",
    },
  },
];
export const CONTACT_CONTENT: SectionHeaderContent = {
  badge: "Kontakt",
  title: "Zaprojektujmy Twoją oszczędną instalację",
  highlightedWord: "oszczędną instalację",
  description:
    "Odpowiedz na kilka pytań, a przygotuję darmową i niezobowiązującą wycenę w 24h.",
};

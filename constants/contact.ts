import {
  ContactFormData,
  ContactStepConfig,
  FieldConfig,
  SectionHeaderContent,
} from "@/types/types";

export const COMPLEX = "KOMPLEKSOWO";
export enum ContactStep {
  SERVICES = 1,
  DETAILS = 2,
  CONTACT = 3,
}
export const CONTACT_STEPS_CONFIG: ContactStepConfig[] = [
  {
    step: ContactStep.SERVICES,
    legend: "Wybór usług i terminu realizacji",
    fields: ["serviceType", "preferredDate"],
  },
  {
    step: ContactStep.DETAILS,
    legend: "Szczegóły zgłoszenia i załączniki",
    fields: ["message", "file"],
  },
  {
    step: ContactStep.CONTACT,
    legend: "Dane kontaktowe i zgody",
    fields: ["name", "email", "phone", "privacyPolicy"],
  },
];
export const CONTACT_CONTENT: SectionHeaderContent = {
  badge: "Kontakt",
  title: "Zaprojektujmy Twoją ",
  highlightedWord: "oszczędną instalację",
  description:
    "Odpowiedz na kilka pytań, a przygotuję dla Ciebie darmową i niezobowiązującą wycenę w 24h.",
};

export const PERSONAL_FIELDS: readonly FieldConfig<ContactFormData>[] = [
  {
    id: "name",
    label: "Imię i nazwisko",
    placeholder: "Podaj imię i nazwisko",
    gridSpan: "full",
    autoComplete: "name",
  },
  {
    id: "phone",
    label: "Telefon",
    placeholder: "+48 123 456 789",
    gridSpan: "half",
    autoComplete: "tel",
  },
  {
    id: "email",
    label: "Email",
    placeholder: "jan@example.com",
    gridSpan: "half",
    autoComplete: "email",
  },
] as const;

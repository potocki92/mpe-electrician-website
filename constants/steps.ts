import { ContactFormData } from "@/types/types";

export type FieldType =
  | "file"
  | "chips"
  | "radio"
  | "input"
  | "select"
  | "textarea";
export interface FormFieldConfig {
  readonly id: string;
  readonly type: FieldType;
  readonly label: string;
  readonly name: keyof ContactFormData;
  readonly hint?: string;
  readonly placeholder?: string;
  readonly options?: readonly { label: string; value: string; icon?: string }[];
}
export interface StepOneConfig {
  readonly LEGEND: string;
  readonly TITLE: string;
  readonly DESCRIPTION: string;
  readonly FIELDS: readonly FormFieldConfig[];
}
export interface StepTwoConfig {
  readonly LEGEND: string;
  readonly TITLE: string;
  readonly DESCRIPTION: string;
  readonly FIELDS: readonly FormFieldConfig[];
}
export interface StepThreeConfig {
  readonly LEGEND: string;
  readonly TITLE: string;
  readonly DESCRIPTION: string;
  readonly FIELDS: readonly FormFieldConfig[];
}
export interface StepContent {
  readonly STEP_ONE: StepOneConfig;
  readonly STEP_TWO: StepTwoConfig;
  readonly STEP_THREE: StepThreeConfig;
}
export const STEP_CONTENT = {
  STEP_ONE: {
    LEGEND: "Wybierz zakres prac — możesz zaznaczyć pakiet lub kilka usług",
    TITLE: "W czym możemy pomóc?",
    DESCRIPTION:
      "Wybierz zakres prac — możesz zaznaczyć pakiet lub kilka usług",
    FIELDS: [
      {
        id: "client-type-field",
        type: "radio",
        label: "Dla kogo jest zlecenie?",
        name: "clientType",
        hint: "Dopasujemy wycenę do rodzaju zlecenia",
        options: [
          { label: "Osoba prywatna", value: "private" },
          { label: "Firma", value: "business" },
        ],
      },
      {
        id: "services-type-field",
        type: "select",
        label: "Zakres prac",
        name: "services",
        placeholder: "Wybierz zakres prac",
      },
      {
        id: "location-type-field",
        type: "input",
        label: "Gdzie realizujemy zlecenie?",
        name: "location",
        placeholder: "Miejscowość lub kod pocztowy",
        hint: "Działamy lokalnie — sprawdzimy dostępność",
      },
    ],
  },
  STEP_TWO: {
    LEGEND: "Szczegóły zgłoszenia",
    TITLE: "Opisz szczegóły zlecenia",
    DESCRIPTION: "Im więcej informacji, tym dokładniejsza wycena",
    FIELDS: [
      {
        id: "timeline-field",
        type: "chips",
        label: "Kiedy chcesz zrealizować usługę?",
        name: "timeline",
        options: [
          { label: "Jak najszybciej", value: "asap", icon: "🔥" },
          { label: "W tym miesiącu", value: "this_month", icon: "📅" },
          { label: "Elastycznie", value: "flexible", icon: "🛠" },
          { label: "Tylko wycena", value: "quote_only", icon: "🧾" },
        ],
      },
      {
        id: "message-field",
        type: "textarea",
        label: "Dodatkowe informacje",
        name: "message",
        placeholder:
          " • Dom czy mieszkanie?\n • Nowa instalacja czy modernizacja?\n • Przybliżona liczba punktów",
      },
      {
        id: "attachments-field",
        type: "file",
        label: "Pokaż nam, co jest do zrobienia (opcjonalnie)",
        name: "attachments",
        hint: "Zdjęcie rozdzielni lub rzut mieszkania przyspieszy wycenę",
      },
    ],
  },
  STEP_THREE: {
    LEGEND: "Dane kontaktowe i zgody",
    TITLE: "Dane kontaktowe",
    DESCRIPTION: "Im więcej informacji, tym dokładniejsza wycena",
    FIELDS: [],
  },
} as const satisfies StepContent;

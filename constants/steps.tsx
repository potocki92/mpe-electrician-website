// steps.tsx
import { FieldErrors, UseFormRegister } from "react-hook-form";

import { ContactStep } from "@/components/organisms/contact-form/steps/ContactStep";
import { ContactFormData, StepConfig, Steps } from "@/types/types";

export const STEPS_RAW = [
  {
    id: Steps?.SERVICES,
    legend: "Wybierz zakres prac — możesz zaznaczyć pakiet lub kilka usług",
    title: "W czym możemy pomóc?",
    description:
      "Wybierz zakres prac — możesz zaznaczyć pakiet lub kilka usług",
    ui: { nextLabel: "⏱ Wstępna wycena w 24h" },
    fields: [
      {
        id: "client-type",
        name: "clientType",
        type: "radio",
        label: "Dla kogo jest zlecenie?",
        options: [
          { label: "Osoba prywatna", value: "private" },
          { label: "Firma", value: "business" },
        ],
        hint: "Dopasujemy wycenę do rodzaju zlecenia",
      },
      {
        id: "services",
        name: "services",
        type: "service-select",
        label: "Zakres prac",
        placeholder: "Wybierz zakres prac",
        hint: "Możesz wybrać kilka usług jednocześnie (dotyczy pojedynczych)",
      },
      {
        id: "location",
        name: "location",
        type: "geo",
        label: "Gdzie realizujemy zlecenie?",
        placeholder: "Miejscowość lub kod pocztowy",
        hint: "Działamy lokalnie — sprawdzimy dostępność",
      },
    ],
  },
  {
    id: Steps?.DETAILS,
    legend: "Szczegóły zgłoszenia",
    title: "Opisz szczegóły zlecenia",
    description: "Im więcej informacji, tym dokładniejsza wycena",
    ui: { nextLabel: "✔ Już prawie gotowe" },
    fields: [
      {
        id: "timeline",
        name: "timeline",
        type: "chips",
        label: "Kiedy chcesz zrealizować usługę?",
        options: [
          { label: "Jak najszybciej", value: "asap", icon: "🔥" },
          { label: "W tym miesiącu", value: "this_month", icon: "📅" },
          { label: "Elastycznie", value: "flexible", icon: "🛠" },
          { label: "Tylko wycena", value: "quote_only", icon: "🧾" },
        ],
      },
      {
        id: "preferredDate",
        name: "preferredDate",
        type: "calendar",
        label: "Preferowana data realizacji",
      },
      {
        id: "message",
        name: "message",
        type: "textarea",
        label: "Dodatkowe informacje",
        placeholder:
          " • Dom czy mieszkanie?\n • Nowa instalacja czy modernizacja?\n • Przybliżona liczba punktów",
      },
      {
        id: "attachments",
        name: "attachments",
        type: "file",
        label: "Pokaż nam, co jest do zrobienia (opcjonalnie)",
        hint: "Zdjęcie rozdzielni lub rzut mieszkania przyspieszy wycenę",
      },
    ],
  },
  {
    id: Steps?.CONTACT,
    legend: "Dane kontaktowe i zgody",
    title: "Gdzie wysłać wycenę?",
    description: "Skontaktujemy się maksymalnie w ciągu 24 godzin",
    ui: { submitLabel: "Zamawiam bezpłatną wycenę" },
    fields: [
      {
        id: "name",
        name: "name",
        type: "input",
        label: "Imię",
        placeholder: "Twoje imię",
      },
      {
        id: "phone",
        name: "phone",
        type: "input",
        label: "Telefon",
        placeholder: "Numer telefonu",
        hint: "Oddzwonimy tylko raz",
      },
      {
        id: "email",
        name: "email",
        type: "input",
        label: "Email",
        placeholder: "Adres email",
        hint: "Wyślemy tu wycenę",
      },
      {
        id: "privacy",
        name: "privacyPolicy",
        type: "checkbox",
        label:
          "Zapoznałem/-am się z informacją o przetwarzaniu danych osobowych",
        hint: (
          <>
            Administratorem danych osobowych jest MPE Instalacje Elektryczne.
            Dane będą przetwarzane wyłącznie w celu kontaktu i realizacji
            zapytania. Szczegóły w{" "}
            <a
              href="/polityka-prywatnosci"
              target="_blank"
              className="underline hover:text-white transition-colors"
            >
              polityce prywatności
            </a>
          </>
        ),
      },
    ],
  },
] as const;

export const ContactInfoStep = ({
  register,
  errors,
}: {
  register: any;
  errors: any;
}) => (
  <ContactStep
    fields={STEPS_RAW[2].fields}
    legend={STEPS_RAW[2].legend}
    title={STEPS_RAW[2].title}
    description={STEPS_RAW[2].description}
    register={register}
    errors={errors}
  />
);

export const STEPS_CONFIG: StepConfig[] = [
  {
    step: Steps.SERVICES,
    fields: STEPS_RAW[0].fields.map((f) => f.name as keyof ContactFormData),
    component: ({
      register,
      errors,
    }: {
      register: UseFormRegister<ContactFormData>;
      errors?: FieldErrors<ContactFormData>;
    }) => (
      <ContactStep
        fields={STEPS_RAW[0].fields}
        title={STEPS_RAW[0].title}
        description={STEPS_RAW[0].description}
        legend={STEPS_RAW[0].legend}
        register={register}
        errors={errors}
      />
    ),
    ui: {
      title: STEPS_RAW[0].title,
      subtitle: STEPS_RAW[0].description,
      nextLabel: STEPS_RAW[0].ui.nextLabel,
    },
  },
  {
    step: Steps.DETAILS,
    fields: STEPS_RAW[1].fields.map((f) => f.name as keyof ContactFormData),
    component: ({
      register,
      errors,
    }: {
      register: UseFormRegister<ContactFormData>;
      errors?: FieldErrors<ContactFormData>;
    }) => (
      <ContactStep
        fields={STEPS_RAW[1].fields}
        title={STEPS_RAW[1].title}
        description={STEPS_RAW[1].description}
        legend={STEPS_RAW[1].legend}
        register={register}
        errors={errors}
      />
    ),
    ui: {
      title: STEPS_RAW[1].title,
      subtitle: STEPS_RAW[1].description,
      nextLabel: STEPS_RAW[1].ui.nextLabel,
    },
  },
  {
    step: Steps.CONTACT,
    fields: STEPS_RAW[2].fields.map((f) => f.name as keyof ContactFormData),
    component: ({
      register,
      errors,
    }: {
      register: UseFormRegister<ContactFormData>;
      errors?: FieldErrors<ContactFormData>;
    }) => (
      <ContactStep
        fields={STEPS_RAW[2].fields}
        title={STEPS_RAW[2].title}
        description={STEPS_RAW[2].description}
        legend={STEPS_RAW[2].legend}
        register={register}
        errors={errors}
      />
    ),
    ui: {
      title: STEPS_RAW[2].title,
      subtitle: STEPS_RAW[2].description,
      submitLabel: STEPS_RAW[2].ui.submitLabel,
    },
  },
];

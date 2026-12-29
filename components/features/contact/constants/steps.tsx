import { Mail, MapPin, Phone, User } from "lucide-react";
import { z } from "zod";

import {
  CheckboxFieldConfig,
  ChipsFieldConfig,
  FileFieldConfig,
  InputFieldConfig,
  SelectFieldConfig,
  ServiceSelectFieldConfig,
} from "@/types/form-fields";
import { RawStepConfig } from "@/types/types";

export const REGISTRATION_STEPS: readonly RawStepConfig[] = [
  {
    id: 1,
    legend: "Wybierz zakres prac — możesz zaznaczyć pakiet lub kilka usług",
    title: "W czym mogę pomóc?",
    description:
      "Wybierz zakres prac — możesz zaznaczyć pakiet lub kilka usług",
    ui: { nextLabel: "Dalej – szczegóły prac" },
    fields: [
      {
        id: "client-type",
        name: "clientType",
        label: "Dla kogo jest zlecenie?",
        type: "radio",
        options: [
          { label: "Osoba prywatna", value: "private" },
          { label: "Firma", value: "business" },
        ],
        hint: "Wycena zależy od zakresu prac",
        schema: z.enum(["private", "business"]),
      } as SelectFieldConfig,
      {
        id: "services",
        name: "services",
        type: "service-select",
        label: "Zakres prac",
        placeholder: "Wybierz zakres prac",
        hint: "Możesz wybrać kilka pojedynczych prac lub jeden pakiet. Jeśli nie wiesz, opisz zlecenie w kolejnym kroku.",
        schema: z.array(z.string()).default([]),
      } as ServiceSelectFieldConfig,
      {
        id: "location",
        name: "location",
        type: "input",
        label: "Gdzie realizujemy zlecenie?",
        placeholder: "Miejscowość lub kod pocztowy",
        hint: "Sprawdzę dostępność w Twojej okolicy",
        autoComplete: "address-level2",
        schema: z.string().min(2, "Podaj miejscowość lub kod pocztowy"),
        icon: MapPin
      } as InputFieldConfig,
    ],
  },
  {
    id: 2,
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
        schema: z.enum(["asap", "this_month", "flexible", "quote_only"]),
      } as ChipsFieldConfig,
      {
        id: "message",
        name: "message",
        type: "textarea",
        inputType: "text",
        label: "Opis zlecenia",
        placeholder:
          " • Dom czy mieszkanie?\n • Nowa instalacja, remont czy drobna wymiana?\n • Ile lamp, gniazdek lub innych punktów?",
        maxLength: 2000,
        schema: z.string().optional(),
      } as InputFieldConfig<"text">,
      {
        id: "attachments",
        name: "attachments",
        type: "file",
        label: "Pokaż, co jest do zrobienia (opcjonalnie)",
        hint: "Zdjęcie lub PDF (JPG, PNG, WEBP, PDF, maks. 4 MB)",
        schema: z.instanceof(File).optional(),
      } as FileFieldConfig,
    ],
  },
  {
    id: 3,
    legend: "Dane kontaktowe i zgody",
    title: "Jak mam się z Tobą skontaktować?",
    description: "Skontaktuję się, aby ustalić szczegóły i termin. Szkic formularza pozostaje w tej przeglądarce do 7 dni i jest usuwany po wysłaniu.",
    ui: { submitLabel: "Zamawiam bezpłatną wycenę" },
    fields: [
      {
        id: "name",
        name: "name",
        type: "input",
        inputType: "text",
        label: "Imię",
        placeholder: "Twoje imię",
        autoComplete: "name",
        schema: z.string().min(2, "Podaj swoje imię"),
        icon: User,
      } as InputFieldConfig<"text">,
      {
        id: "phone",
        name: "phone",
        type: "input",
        inputType: "tel",
        label: "Telefon",
        placeholder: "Numer telefonu",
        hint: "Numer do kontaktu w sprawie zlecenia",
        autoComplete: "tel",
        inputMode: "tel",
        schema: z.string().min(9, "Numer telefonu jest za krótki"),
        icon: Phone,
      } as InputFieldConfig<"tel">,
      {
        id: "email",
        name: "email",
        type: "input",
        inputType: "email",
        label: "Email",
        placeholder: "Adres email",
        hint: "Adres do kontaktu w sprawie wyceny",
        autoComplete: "email",
        inputMode: "email",
        schema: z.string().email("Niepoprawny format email"),
        icon: Mail,
      } as InputFieldConfig<"email">,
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
        schema: z.literal(true, {
          errorMap: () => ({
            message: "Musisz zaakceptować politykę prywatności",
          }),
        }),
      } as CheckboxFieldConfig,
    ],
  },
];

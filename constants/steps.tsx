import { RawStepConfig } from "@/types/types";

export const STEPS_CONFIG: readonly RawStepConfig[] = [
  {
    id: 1,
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
        hint: "Dopasujemy wycenę do rodzaju zlecenia",
        options: [
          { label: "Osoba prywatna", value: "private" },
          { label: "Firma", value: "business" },
        ],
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
    id: 3,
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
            Administratorem danych osobowych jest MPE Instalacje Elektryczne. Dane będą przetwarzane
            wyłącznie w celu kontaktu i realizacji zapytania. Szczegóły w{" "}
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

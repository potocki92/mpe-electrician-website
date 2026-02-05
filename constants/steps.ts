export const STEP_CONTENT = {
  STEP_ONE: {
    LEGEND: "Wybór usług i preferowanej daty",
    TITLE: "W czym możemy pomóc?",
  },
  STEP_TWO: {
    LEGEND: "Szczegóły zgłoszenia",
    TITLE: "Opisz szczegóły",
    FIELDS: {
      MESSAGE: {
        LABEL: "Wiadomość",
        PLACEHOLDER: "Opisz dodatkowe szczegóły zlecenia...",
      },
      FILE: {
        LABEL: "Załącznik (Zdjęcie lub PDF)",
      },
    },
  },
  STEP_THREE: {
    LEGEND: "Dane kontaktowe i zgody",
    TITLE: "Dane kontaktowe",
    PRIVACY:
      "Wyrażam zgodę na przetwarzanie moich danych osobowych zgodnie z polityką prywatności w celu obsługi zapytania ofertowego.",
  },
} as const;

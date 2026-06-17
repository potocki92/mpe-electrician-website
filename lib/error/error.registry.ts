/**
 * Deskryptor pojedynczego typu błędu w rejestrze aplikacji.
 */
export interface ErrorDescriptor {
  /** Ikona pomocnicza używana głównie w logach i diagnostyce. */
  icon: string;
  /** Domyślny komunikat bezpieczny dla użytkownika końcowego. */
  defaultUserMessage: string;
}

/**
 * Centralny, **jedyny** rejestr typów błędów aplikacji.
 *
 * To pojedyncze źródło prawdy: kod błędu (klucz), ikona oraz domyślny
 * komunikat user-facing. Dodanie nowego błędu = jeden wpis tutaj.
 *
 * Z tego rejestru wyprowadzane są `ErrorCode` oraz `ERROR_ICONS`
 * (patrz `error.types.ts`) — nie trzeba ich już utrzymywać ręcznie.
 */
export const ERROR_REGISTRY = {
  INVALID_INPUT: {
    icon: "⚠️",
    defaultUserMessage: "Nieprawidłowe dane wejściowe",
  },
  DATABASE_ERROR: {
    icon: "🗄️",
    defaultUserMessage: "Błąd zapisu do bazy danych",
  },
  ANALYTICS_BAD_REQUEST: {
    icon: "📊",
    defaultUserMessage: "Niepoprawne dane dla analityki",
  },
  NOT_FOUND: {
    icon: "❌",
    defaultUserMessage: "Nie znaleziono zasobu",
  },
  RATE_LIMIT: {
    icon: "⏱️",
    defaultUserMessage: "Za dużo prób, spróbuj później",
  },
  NETWORK: {
    icon: "🌐",
    defaultUserMessage: "Błąd sieci",
  },
  ANALYTICS_ERROR: {
    icon: "📊",
    defaultUserMessage: "Błąd wysyłania analityki",
  },
  UNKNOWN: {
    icon: "❓",
    defaultUserMessage: "Coś poszło nie tak",
  },
  CONTACT_SUBMIT_ERROR: {
    icon: "💌",
    defaultUserMessage: "Błąd wysyłania formularza kontaktowego",
  },
  UPLOAD_ERROR: {
    icon: "📎",
    defaultUserMessage: "Nie udało się przesłać pliku",
  },
  VALIDATION_ERROR: {
    icon: "⚠️",
    defaultUserMessage: "Błąd walidacji danych",
  },
  AUTH_ERROR: {
    icon: "🔒",
    defaultUserMessage: "Błąd autoryzacji",
  },
  PERMISSION_DENIED: {
    icon: "🚫",
    defaultUserMessage: "Brak uprawnień do wykonania tej akcji",
  },
  SERVICE_UNAVAILABLE: {
    icon: "🛠️",
    defaultUserMessage: "Usługa chwilowo niedostępna",
  },
  TIMEOUT: {
    icon: "⏱️",
    defaultUserMessage: "Przekroczono limit czasu żądania",
  },
  CONFLICT: {
    icon: "⚡",
    defaultUserMessage: "Konflikt danych, operacja nie powiodła się",
  },
  NOT_IMPLEMENTED: {
    icon: "📝",
    defaultUserMessage: "Funkcja nie została zaimplementowana",
  },
  BAD_REQUEST: {
    icon: "❗",
    defaultUserMessage: "Niepoprawne żądanie",
  },
  EXTERNAL_API_ERROR: {
    icon: "🌐",
    defaultUserMessage: "Błąd zewnętrznej usługi",
  },
  ANALYTICS_API_ERROR: {
    icon: "📊",
    defaultUserMessage: "Błąd API analityki",
  },
} satisfies Record<string, ErrorDescriptor>;

/**
 * Domenowy kod błędu — wyprowadzony bezpośrednio z kluczy rejestru.
 *
 * Dzięki temu lista kodów i ich opisy nie mogą się rozjechać.
 */
export type ErrorCode = keyof typeof ERROR_REGISTRY;

import { ErrorCode, ERROR_ICONS } from "./error.types";

export interface ErrorDescriptor {
  code: ErrorCode;
  icon: string;
  defaultUserMessage: string;
}

export const ERROR_REGISTRY: Record<ErrorCode, ErrorDescriptor> = {
  "INVALID_INPUT": {
    code: "INVALID_INPUT",
    icon: ERROR_ICONS.INVALID_INPUT,
    defaultUserMessage: "Nieprawidłowe dane wejściowe",
  },
  "DATABASE_ERROR": {
    code: "DATABASE_ERROR",
    icon: ERROR_ICONS.DATABASE_ERROR,
    defaultUserMessage: "Błąd zapisu do bazy danych",
  },
  "ANALYTICS_BAD_REQUEST": {
    code: "ANALYTICS_BAD_REQUEST",
    icon: ERROR_ICONS.ANALYTICS_BAD_REQUEST,
    defaultUserMessage: "Niepoprawne dane dla analityki",
  },
  "NOT_FOUND": {
    code: "NOT_FOUND",
    icon: ERROR_ICONS.NOT_FOUND,
    defaultUserMessage: "Nie znaleziono zasobu",
  },
  "RATE_LIMIT": {
    code: "RATE_LIMIT",
    icon: ERROR_ICONS.RATE_LIMIT,
    defaultUserMessage: "Za dużo prób, spróbuj później",
  },
  "NETWORK": {
    code: "NETWORK",
    icon: ERROR_ICONS.NETWORK,
    defaultUserMessage: "Błąd sieci",
  },
  "ANALYTICS_ERROR": {
    code: "ANALYTICS_ERROR",
    icon: ERROR_ICONS.ANALYTICS_ERROR,
    defaultUserMessage: "Błąd wysyłania analityki",
  },
  "UNKNOWN": {
    code: "UNKNOWN",
    icon: ERROR_ICONS.UNKNOWN,
    defaultUserMessage: "Coś poszło nie tak",
  },
  "CONTACT_SUBMIT_ERROR": {
    code: "CONTACT_SUBMIT_ERROR",
    icon: ERROR_ICONS.CONTACT_SUBMIT_ERROR,
    defaultUserMessage: "Błąd wysyłania formularza kontaktowego",
  },
  UPLOAD_ERROR: {
    code: "UPLOAD_ERROR",
    icon: ERROR_ICONS.UPLOAD_ERROR,
    defaultUserMessage: "Nie udało się przesłać pliku",
  },
  VALIDATION_ERROR: {
    code: "VALIDATION_ERROR",
    icon: ERROR_ICONS.VALIDATION_ERROR,
    defaultUserMessage: "Błąd walidacji danych",
  },
  AUTH_ERROR: {
    code: "AUTH_ERROR",
    icon: ERROR_ICONS.AUTH_ERROR,
    defaultUserMessage: "Błąd autoryzacji",
  },
  PERMISSION_DENIED: {
    code: "PERMISSION_DENIED",
    icon: ERROR_ICONS.PERMISSION_DENIED,
    defaultUserMessage: "Brak uprawnień do wykonania tej akcji",
  },
  SERVICE_UNAVAILABLE: {
    code: "SERVICE_UNAVAILABLE",
    icon: ERROR_ICONS.SERVICE_UNAVAILABLE,
    defaultUserMessage: "Usługa chwilowo niedostępna",
  },
  TIMEOUT: {
    code: "TIMEOUT",
    icon: ERROR_ICONS.TIMEOUT,
    defaultUserMessage: "Przekroczono limit czasu żądania",
  },
  CONFLICT: {
    code: "CONFLICT",
    icon: ERROR_ICONS.CONFLICT,
    defaultUserMessage: "Konflikt danych, operacja nie powiodła się",
  },
  NOT_IMPLEMENTED: {
    code: "NOT_IMPLEMENTED",
    icon: ERROR_ICONS.NOT_IMPLEMENTED,
    defaultUserMessage: "Funkcja nie została zaimplementowana",
  },
  BAD_REQUEST: {
    code: "BAD_REQUEST",
    icon: ERROR_ICONS.BAD_REQUEST,
    defaultUserMessage: "Niepoprawne żądanie",
  },
  EXTERNAL_API_ERROR: {
    code: "EXTERNAL_API_ERROR",
    icon: ERROR_ICONS.EXTERNAL_API_ERROR,
    defaultUserMessage: "Błąd zewnętrznej usługi",
  },
  ANALYTICS_API_ERROR: {
    code: "ANALYTICS_API_ERROR",
    icon: ERROR_ICONS.ANALYTICS_API_ERROR,
    defaultUserMessage: "Błąd API analityki"
  }
};

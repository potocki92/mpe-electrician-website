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
};

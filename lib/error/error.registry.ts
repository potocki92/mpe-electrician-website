import { ErrorCode } from "./error.types";

export interface ErrorDescriptor {
  code: ErrorCode;
  icon: string;
  defaultUserMessage: string;
}

export const ERROR_REGISTRY: Record<ErrorCode, ErrorDescriptor> = {
  INVALID_INPUT: {
    code: ErrorCode.INVALID_INPUT,
    icon: "⚠️",
    defaultUserMessage: "Nieprawidłowe dane wejściowe",
  },
  DATABASE_ERROR: {
    code: ErrorCode.DATABASE_ERROR,
    icon: "🗄️",
    defaultUserMessage: "Błąd zapisu do bazy danych",
  },
  NOT_FOUND: {
    code: ErrorCode.NOT_FOUND,
    icon: "❌",
    defaultUserMessage: "Nie znaleziono zasobu",
  },
  RATE_LIMIT: {
    code: ErrorCode.RATE_LIMIT,
    icon: "⏱️",
    defaultUserMessage: "Za dużo prób, spróbuj później",
  },
  NETWORK: {
    code: ErrorCode.NETWORK,
    icon: "🌐",
    defaultUserMessage: "Błąd sieci",
  },
  ANALYTICS_ERROR: {
    code: ErrorCode.ANALYTICS_ERROR,
    icon: "📊",
    defaultUserMessage: "Błąd wysyłania analityki",
  },
  UNKNOWN: {
    code: ErrorCode.UNKNOWN,
    icon: "🔥",
    defaultUserMessage: "Coś poszło nie tak",
  },
  CONTACT_SUBMIT_ERROR: {
    code: ErrorCode.UNKNOWN, // możesz użyć UNKNOWN lub dodać osobny kod
    icon: "🔥",
    defaultUserMessage: "Błąd wysyłania formularza kontaktowego",
  },
};
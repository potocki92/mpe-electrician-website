/**
 * Lista domenowych kodów błędów używanych w całej aplikacji.
 *
 * Zasada: każdy nowy kod dodany tutaj powinien być również
 * odzwierciedlony w `ERROR_ICONS`, `ERROR_REGISTRY` oraz
 * (jeśli dotyczy warstwy HTTP) w `getStatusFromCode`.
 */
export type ErrorCode =
  | "INVALID_INPUT"
  | "DATABASE_ERROR"
  | "ANALYTICS_BAD_REQUEST"
  | "NOT_FOUND"
  | "RATE_LIMIT"
  | "NETWORK"
  | "ANALYTICS_ERROR"
  | "UNKNOWN"
  | "CONTACT_SUBMIT_ERROR"
  | "UPLOAD_ERROR"
  | "VALIDATION_ERROR"
  | "AUTH_ERROR"
  | "PERMISSION_DENIED"
  | "SERVICE_UNAVAILABLE"
  | "TIMEOUT"
  | "CONFLICT"
  | "NOT_IMPLEMENTED"
  | "BAD_REQUEST"
  | "EXTERNAL_API_ERROR"
  | "ANALYTICS_API_ERROR";

/**
 * Mapowanie kodów błędów na ikony używane w logach i komunikatach diagnostycznych.
 */
export const ERROR_ICONS: Record<ErrorCode, string> = {
  INVALID_INPUT: "⚠️",
  DATABASE_ERROR: "🗄️",
  ANALYTICS_BAD_REQUEST: "📊",
  NOT_FOUND: "❌",
  RATE_LIMIT: "⏱️",
  NETWORK: "🌐",
  ANALYTICS_ERROR: "📊",
  UNKNOWN: "❓",
  CONTACT_SUBMIT_ERROR: "💌",
  UPLOAD_ERROR: "📎",
  VALIDATION_ERROR: "⚠️",
  AUTH_ERROR: "🔒",
  PERMISSION_DENIED: "🚫",
  SERVICE_UNAVAILABLE: "🛠️",
  TIMEOUT: "⏱️",
  CONFLICT: "⚡",
  NOT_IMPLEMENTED: "📝",
  BAD_REQUEST: "❗",
  EXTERNAL_API_ERROR: "🌐",
  ANALYTICS_API_ERROR: "📊",
};

/**
 * Opcje inicjalizacji obiektu `AppError`.
 */
export interface AppErrorOptions {
  /** Domenowy kod błędu (wymagany). */
  code: ErrorCode;
  /** Techniczny komunikat wewnętrzny (dla deweloperów/logów). */
  message?: string;
  /** Komunikat bezpieczny do prezentacji użytkownikowi końcowemu. */
  userMessage?: string;
  /** Dodatkowe metadane diagnostyczne. */
  meta?: Record<string, unknown>;
  /** Oryginalna przyczyna błędu (błąd zewnętrzny, wyjątek itp.). */
  cause?: unknown;
}

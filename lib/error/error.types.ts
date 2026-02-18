export type ErrorCode =
  | "INVALID_INPUT"
  | "DATABASE_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMIT"
  | "NETWORK"
  | "ANALYTICS_ERROR"
  | "UNKNOWN"
  | "CONTACT_SUBMIT_ERROR";

export const ERROR_ICONS: Record<ErrorCode, string> = {
  INVALID_INPUT: "⚠️",
  DATABASE_ERROR: "🗄️",
  NOT_FOUND: "❌",
  RATE_LIMIT: "⏱️",
  NETWORK: "🌐",
  ANALYTICS_ERROR: "📊",
  UNKNOWN: "❓",
  CONTACT_SUBMIT_ERROR: "💌",
};

export interface AppErrorOptions {
  code: ErrorCode;
  message?: string; // internal message
  userMessage?: string; // message dla klienta
  meta?: Record<string, any>; // dodatkowe info
}

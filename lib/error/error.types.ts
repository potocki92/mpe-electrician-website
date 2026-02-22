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

export interface AppErrorOptions {
  code: ErrorCode;
  message?: string; // internal message
  userMessage?: string; // message dla klienta
  meta?: Record<string, unknown>; // dodatkowe info
  cause?: unknown;
}

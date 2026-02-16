export enum ErrorCode {
  INVALID_INPUT = "INVALID_INPUT",
  DATABASE_ERROR = "DATABASE_ERROR",
  NOT_FOUND = "NOT_FOUND",
  RATE_LIMIT = "RATE_LIMIT",
  NETWORK = "NETWORK",
  ANALYTICS_ERROR = "ANALYTICS_ERROR",
  UNKNOWN = "UNKNOWN",
}

export const ERROR_ICONS: Record<ErrorCode, string> = {
  INVALID_INPUT: "⚠️",
  DATABASE_ERROR: "🗄️",
  NOT_FOUND: "❌",
  RATE_LIMIT: "⏱️",
  NETWORK: "🌐",
  ANALYTICS_ERROR: "📊",
  UNKNOWN: "❓",
}

export interface AppErrorOptions {
  code: ErrorCode;
  message?: string;       // internal message
  userMessage?: string;   // message dla klienta
  meta?: Record<string, any>; // dodatkowe info
}
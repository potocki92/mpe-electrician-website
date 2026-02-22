// /lib/error/error.report.ts

import { AppError } from "./error";
import { logError } from "./error.logger";

/**
 * Central error reporter for backend layer.
 * Responsible for:
 * - Structured logging
 * - Future integration with monitoring tools (Sentry, Datadog etc.)
 */
export const reportError = (
  error: unknown,
  context?: string,
  meta?: Record<string, unknown>
) => {
  if (error instanceof AppError) {
    logError(error, context, {
      code: error.code,
      userMessage: error.userMessage,
      meta: error.meta,
      ...meta,
    });
    return;
  }

  if (error instanceof Error) {
    logError(error, context, meta);
    return;
  }

  logError(
    new Error("Unknown error type"),
    context,
    { originalError: error, ...meta }
  );
};
import { AppError } from "./error";
import { logError } from "./error.logger";

/**
 * Centralny reporter błędów warstwy backendowej.
 *
 * Odpowiada za:
 * - normalizację wejścia `unknown`,
 * - delegowanie do warstwy logowania,
 * - przygotowanie punktu pod integracje monitorujące (Sentry, Datadog).
 *
 * @param error Dowolna wartość błędu przechwycona w `catch`.
 * @param context Opcjonalny kontekst operacji (np. nazwa endpointu).
 * @param meta Dodatkowe metadane diagnostyczne.
 */
export const reportError = (
  error: unknown,
  context?: string,
  meta?: Record<string, unknown>,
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

  logError(new Error("Unknown error type"), context, { originalError: error, ...meta });
};

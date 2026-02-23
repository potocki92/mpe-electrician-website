import { AppError } from "./error";
import { logError } from "./error.logger";
import { ERROR_REGISTRY } from "./error.registry";
import { ErrorCode } from "./error.types";

/**
 * Opcje fabryki `createAppError`.
 */
interface CreateAppErrorOptions {
  /** Jawny kod domenowy błędu (ma priorytet nad registryKey). */
  code?: ErrorCode;
  /** Klucz wpisu w `ERROR_REGISTRY` (ikona + domyślny user message). */
  registryKey?: keyof typeof ERROR_REGISTRY;
  /** Opcjonalny komunikat dla użytkownika końcowego (nadpisuje domyślny). */
  userMessage?: string;
  /** Techniczna wiadomość błędu (dla logów / diagnostyki). */
  message?: string;
  /** Dodatkowe metadane diagnostyczne. */
  meta?: Record<string, unknown>;
  /** Oryginalna przyczyna błędu. */
  cause?: unknown;
  /** Czy logować od razu przy utworzeniu błędu (domyślnie: `true`). */
  log?: boolean;
}

/**
 * Tworzy obiekt `AppError` w sposób ustandaryzowany.
 *
 * Domyślnie wykonuje logowanie utworzonego błędu,
 * dzięki czemu każdy krytyczny punkt może być śledzony
 * nawet przed zwróceniem odpowiedzi HTTP.
 */
export const createAppError = (options: CreateAppErrorOptions) => {
  const registryCode = options.registryKey ? ERROR_REGISTRY[options.registryKey]?.code : undefined;

  const err = new AppError({
    code: options.code || registryCode || "UNKNOWN",
    userMessage: options.userMessage,
    message: options.message,
    meta: options.meta,
    cause: options.cause,
    registryKey: options.registryKey,
  });

  if (options.log !== false) {
    logError(err, "AppError created", options.meta);
  }

  return err;
};

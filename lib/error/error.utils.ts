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
  /**
   * Czy logować od razu przy utworzeniu błędu (domyślnie: `false`).
   *
   * Domyślnie błąd jest logowany dopiero w warstwie raportującej
   * (`reportError`/`toNextResponse`) przy przechwyceniu — to zapobiega
   * podwójnemu logowaniu tego samego błędu.
   */
  log?: boolean;
}

/**
 * Tworzy obiekt `AppError` w sposób ustandaryzowany.
 *
 * Domyślnie **nie** loguje — logowanie następuje raz, w warstwie
 * raportującej przy przechwyceniu błędu. Ustaw `log: true`, jeśli błąd
 * jest tworzony bez zamiaru rzucenia (np. tylko do diagnostyki).
 */
export const createAppError = (options: CreateAppErrorOptions) => {
  const err = new AppError({
    code: options.code || options.registryKey || "UNKNOWN",
    userMessage: options.userMessage,
    message: options.message,
    meta: options.meta,
    cause: options.cause,
    registryKey: options.registryKey,
  });

  if (options.log === true) {
    logError(err, "AppError created", options.meta);
  }

  return err;
};

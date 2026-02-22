import { AppError } from "./error";
import { logError } from "./error.logger";
import { ERROR_REGISTRY } from "./error.registry";
import { ErrorCode } from "./error.types";

interface CreateAppErrorOptions {
  code?: ErrorCode;                         // opcjonalny kod błędu
  registryKey?: keyof typeof ERROR_REGISTRY; // klucz do registry, jeśli chcesz ikonę + tekst
  userMessage?: string;                     // nadpisuje domyślny komunikat
  message?: string;                         // wewnętrzna wiadomość
  meta?: Record<string, unknown>;               // dodatkowe info
  cause?: unknown;
  log?: boolean;                             // czy logować, domyślnie true
}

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
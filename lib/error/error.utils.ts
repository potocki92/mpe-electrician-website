import { AppError } from "./error";
import { ERROR_REGISTRY } from "./error.registry";
import { ErrorCode } from "./error.types";
import { logError } from "./error.logger";

interface CreateAppErrorOptions {
  code?: ErrorCode;                         // opcjonalny kod błędu
  registryKey?: keyof typeof ERROR_REGISTRY; // klucz do registry, jeśli chcesz ikonę + tekst
  userMessage?: string;                     // nadpisuje domyślny komunikat
  message?: string;                         // wewnętrzna wiadomość
  meta?: Record<string, any>;               // dodatkowe info
  log?: boolean;                             // czy logować, domyślnie true
}

export const createAppError = (options: CreateAppErrorOptions) => {
  const err = new AppError({
    code: options.code || ERROR_REGISTRY[options.registryKey!]?.code || ErrorCode.UNKNOWN,
    userMessage: options.userMessage,
    message: options.message,
    meta: options.meta,
    registryKey: options.registryKey,
  });

  if (options.log !== false) {
    logError(err, "AppError created", options.meta);
  }

  return err;
};
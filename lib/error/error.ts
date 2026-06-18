import { ERROR_REGISTRY } from "./error.registry";
import { AppErrorOptions, ErrorCode } from "./error.types";

/**
 * Aplikacyjny typ błędu z rozszerzonym kontraktem domenowym.
 *
 * Rozszerza natywny `Error` o:
 * - `code` (kod domenowy),
 * - `userMessage` (komunikat dla użytkownika),
 * - `meta` (diagnostyka),
 * - `icon` (czytelność logów).
 */
export class AppError extends Error {
  public code: ErrorCode;
  public userMessage: string;
  public meta?: Record<string, unknown>;
  public icon: string;

  /**
   * @param options Konfiguracja błędu.
   * @param options.registryKey Opcjonalny klucz rejestru dla automatycznego
   * wypełnienia kodu, ikony i domyślnego komunikatu.
   */
  constructor(options: AppErrorOptions & { registryKey?: keyof typeof ERROR_REGISTRY }) {
    const descriptor = options.registryKey ? ERROR_REGISTRY[options.registryKey] : undefined;

    super(options.message || descriptor?.defaultUserMessage || "Błąd nieznany", {
      cause: options.cause,
    });

    this.name = "AppError";
    Object.setPrototypeOf(this, new.target.prototype);

    this.code = options.code || options.registryKey || "UNKNOWN";
    this.userMessage = options.userMessage || descriptor?.defaultUserMessage || "Błąd nieznany";
    this.meta = options.meta;
    this.icon = descriptor?.icon || "❓";
  }

  /**
   * Zwraca czytelną, skróconą reprezentację błędu do logów i debugowania.
   */
  toString() {
    return `${this.icon} [${this.code}] ${this.userMessage}`;
  }
}

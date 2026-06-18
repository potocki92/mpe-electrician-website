import { ERROR_REGISTRY, type ErrorCode } from "./error.registry";

/**
 * Lista domenowych kodów błędów używanych w całej aplikacji.
 *
 * Źródłem prawdy jest `ERROR_REGISTRY` (`error.registry.ts`) — `ErrorCode`
 * jest z niego wyprowadzony. Aby dodać nowy kod, wystarczy jeden wpis w rejestrze.
 */
export type { ErrorCode };

/**
 * Mapowanie kodów błędów na ikony używane w logach i komunikatach diagnostycznych.
 *
 * Wyprowadzane automatycznie z `ERROR_REGISTRY`, aby uniknąć duplikacji.
 */
export const ERROR_ICONS = Object.fromEntries(
  Object.entries(ERROR_REGISTRY).map(([code, descriptor]) => [code, descriptor.icon]),
) as Record<ErrorCode, string>;

/**
 * Opcje inicjalizacji obiektu `AppError`.
 */
export interface AppErrorOptions {
  /** Domenowy kod błędu (wymagany). */
  code: ErrorCode;
  /** Techniczny komunikat wewnętrzny (dla deweloperów/logów). */
  message?: string;
  /** Komunikat bezpieczny do prezentacji użytkownikowi końcowemu. */
  userMessage?: string;
  /** Dodatkowe metadane diagnostyczne. */
  meta?: Record<string, unknown>;
  /** Oryginalna przyczyna błędu (błąd zewnętrzny, wyjątek itp.). */
  cause?: unknown;
}

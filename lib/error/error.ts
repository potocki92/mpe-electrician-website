import { ERROR_REGISTRY } from "./error.registry";
import { AppErrorOptions } from "./error.types";

export class AppError extends Error {
  public code: string;
  public userMessage: string;
  public meta?: Record<string, unknown>;
  public icon: string;

  constructor(options: AppErrorOptions & { registryKey?: keyof typeof ERROR_REGISTRY }) {
    const descriptor = options.registryKey ? ERROR_REGISTRY[options.registryKey] : undefined;

    super(options.message || descriptor?.defaultUserMessage || "Błąd nieznany", {
      cause: options.cause,
    });
    this.name = "AppError";
    Object.setPrototypeOf(this, new.target.prototype);
    this.code = options.code || descriptor?.code || "UNKNOWN";
    this.userMessage = options.userMessage || descriptor?.defaultUserMessage || "Błąd nieznany";
    this.meta = options.meta;
    this.icon = descriptor?.icon || "❓";
  }

  toString() {
    return `${this.icon} [${this.code}] ${this.userMessage}`;
  }
}
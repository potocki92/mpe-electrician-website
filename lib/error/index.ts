/**
 * Publiczne API warstwy obsługi błędów (`lib/error`).
 *
 * Preferowany punkt importu dla reszty aplikacji:
 *
 * ```ts
 * import { createAppError, toNextResponse } from "@/lib/error";
 * ```
 */
export { AppError } from "./error";
export { createAppError } from "./error.utils";
export { reportError } from "./error.report";
export { logError } from "./error.logger";
export { getStatusFromCode } from "./getStatusFromCode";
export { toNextResponse } from "./toNextResponse";
export { ERROR_REGISTRY } from "./error.registry";
export { ERROR_ICONS } from "./error.types";

export type { ErrorDescriptor } from "./error.registry";
export type { ErrorCode, AppErrorOptions } from "./error.types";

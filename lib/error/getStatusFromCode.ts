import { ErrorCode } from "./error.types";


/**
 * Mapuje kod domenowy błędu na HTTP status.
 * Centralne miejsce prawdy dla warstwy HTTP.
 */
export const getStatusFromCode = (code: ErrorCode | string): number => {
  switch (code) {
    case "RATE_LIMIT":
      return 429;

    case "BAD_REQUEST":
    case "INVALID_INPUT":
      return 400;

    case "NOT_FOUND":
      return 404;

    case "ANALYTICS_ERROR":
    case "NETWORK":
    case "CONTACT_SUBMIT_ERROR":
    case "DATABASE_ERROR":
      return 500;

    default:
      return 500;
  }
};

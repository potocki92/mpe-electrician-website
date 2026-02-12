/**
 * Formats a date string to Polish locale.
 */
export const formatDate = (dateString: string): string =>
  new Date(dateString).toLocaleString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

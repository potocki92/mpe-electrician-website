/**
 * Formatuje datę wejściową do reprezentacji zgodnej z lokalizacją `pl-PL`.
 *
 * Wynik zawiera datę i godzinę w formacie przyjaznym dla interfejsu użytkownika,
 * np. `31.12.2025, 18:45`.
 *
 * @param dateString - Data wejściowa akceptowalna przez konstruktor `Date`.
 * @returns Sformatowany ciąg znaków z datą i godziną.
 */
export const formatDate = (dateString: string): string =>
  new Date(dateString).toLocaleString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

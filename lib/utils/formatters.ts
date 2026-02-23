/**
 * Normalizuje wartość URL kontaktowego do poprawnego `href`.
 *
 * Reguły:
 * - adres e-mail bez prefixu zostanie zamieniony na `mailto:`,
 * - numer telefonu bez prefixu zostanie zamieniony na `tel:`
 *   oraz oczyszczony ze spacji,
 * - pozostałe wartości zwracane są bez zmian.
 *
 * @param url Surowa wartość URL/telefonu/emaila.
 * @returns Wartość gotowa do użycia jako `href`.
 */
export const getFormattedHref = (url: string) => {
  if (url.includes("@") && !url.startsWith("mailto:")) return `mailto:${url}`;
  if (/^[+0-9\s-]+$/.test(url) && !url.startsWith("tel:")) {
    return `tel:${url.replace(/\s/g, "")}`;
  }

  return url;
};

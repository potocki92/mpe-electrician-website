/**
 * Tworzy opóźnioną (debounced) wersję przekazanej funkcji.
 *
 * Każde kolejne wywołanie resetuje licznik czasu, więc `fn`
 * wykona się dopiero po upływie `delay` od ostatniego wywołania.
 *
 * @template TArgs Typ argumentów przekazywanych do funkcji.
 * @param fn Funkcja, która ma być wykonana po czasie bezczynności.
 * @param delay Opóźnienie w milisekundach.
 * @returns Funkcja debounced przyjmująca te same argumenty co `fn`.
 */
export const debounce = <TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  delay: number,
) => {
  let timer: ReturnType<typeof setTimeout>;

  return (...args: TArgs) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

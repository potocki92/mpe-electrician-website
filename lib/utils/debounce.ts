/**
 * Creates a debounced version of a function.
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

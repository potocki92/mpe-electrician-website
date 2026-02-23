"use client";

import { useSyncExternalStore } from "react";

/**
 * No-op subskrypcja wymagana przez `useSyncExternalStore`.
 */
function subscribe() {
  return () => {};
}

/**
 * Zwraca `true` dopiero po zamontowaniu komponentu po stronie klienta.
 * Przydatne do bezpiecznego renderowania fragmentów zależnych od `window`/`document`.
 */
export function useHasMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

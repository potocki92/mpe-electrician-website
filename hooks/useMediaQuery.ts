"use client";

import { useSyncExternalStore, useCallback } from "react";

/**
 * Profesjonalny hook do Media Query, bezpieczny dla SSR i React 18.
 */
export const useMediaQuery = (query: string): boolean => {
  // Funkcja subskrybująca zmiany
  const subscribe = useCallback(
    (callback: () => void) => {
      const matchMedia = window.matchMedia(query);
      matchMedia.addEventListener("change", callback);
      return () => matchMedia.removeEventListener("change", callback);
    },
    [query]
  );

  // Funkcja pobierająca aktualną wartość (tylko na kliencie)
  const getSnapshot = () => {
    return window.matchMedia(query).matches;
  };

  // Funkcja dla serwera (SSR) - zwracamy bezpieczny fallback
  const getServerSnapshot = () => {
    return false; // Domyślnie mobile-first
  };

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
};
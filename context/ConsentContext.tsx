"use client";
import { createContext, useContext, useSyncExternalStore, ReactNode } from "react";

import {
  ConsentStatus,
  getConsent,
  getServerConsentSnapshot,
  setConsent,
  subscribeConsent,
} from "@/lib/analytics/client/consent.client";

interface ConsentContextType {
  /** Aktualny status zgody (`"unknown"` dopóki użytkownik nie wybierze). */
  status: ConsentStatus;
  /** Czy analityka jest dozwolona. */
  hasConsent: boolean;
  /** Czy użytkownik podjął już decyzję (ukrywa baner). */
  hasDecided: boolean;
  accept: () => void;
  decline: () => void;
}

const ConsentContext = createContext<ConsentContextType | undefined>(undefined);

/**
 * Provider zgody RODO. Synchronizuje stan z `localStorage` przez
 * `lib/analytics/client/consent.client` (z obsługą zmian między kartami).
 */
export const ConsentProvider = ({ children }: { children: ReactNode }) => {
  const status = useSyncExternalStore(
    subscribeConsent,
    getConsent,
    getServerConsentSnapshot,
  );

  const accept = () => setConsent("granted");
  const decline = () => setConsent("denied");

  return (
    <ConsentContext.Provider
      value={{
        status,
        hasConsent: status === "granted",
        hasDecided: status !== "unknown",
        accept,
        decline,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
};

export const useConsent = () => {
  const context = useContext(ConsentContext);
  if (!context)
    throw new Error("useConsent must be used within ConsentProvider");
  return context;
};

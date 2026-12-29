"use client";

import { useEffect, useRef } from "react";
import { useServiceContext } from "@/context/ServiceContext";
import type { UseFormReturn } from "react-hook-form";

import type { ContactFormValues } from "@/components/features/contact/contact_form/types";

const DRAFT_KEY = "contactFormDraft";
const DRAFT_TTL = 1000 * 60 * 60 * 24 * 7; // 7 dni

/** Dane draftu — bez pól binarnych (`attachments` to obiekt `File`). */
type DraftData = Partial<Omit<ContactFormValues, "attachments">>;

interface StoredDraft {
  savedAt: number;
  data: DraftData;
}

/**
 * Odczytuje zapisany szkic formularza (jeśli istnieje i nie wygasł).
 */
const loadDraft = (): DraftData | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as StoredDraft;
    if (!parsed?.savedAt || Date.now() - parsed.savedAt > DRAFT_TTL) {
      localStorage.removeItem(DRAFT_KEY);
      return null;
    }

    // `preferredDate` jest serializowana do stringa ISO — przywracamy obiekt Date.
    if (typeof parsed.data.preferredDate === "string") {
      parsed.data.preferredDate = new Date(parsed.data.preferredDate);
    }

    return parsed.data;
  } catch {
    return null;
  }
};

/**
 * Usuwa zapisany szkic formularza (np. po udanej wysyłce).
 */
export const clearFormDraft = (): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(DRAFT_KEY);
};

/**
 * Autosave szkicu formularza kontaktowego:
 * - przywraca zapisane wartości przy pierwszym montażu,
 * - zapisuje zmiany do `localStorage` z debounce,
 * - pomija pola binarne (`attachments`).
 *
 * Dzięki temu odświeżenie strony lub przypadkowe wyjście nie kasuje
 * danych wprowadzonych w wieloetapowym formularzu.
 */
export const useFormDraft = (form: UseFormReturn<ContactFormValues>) => {
  const restored = useRef(false);
  const { selectedServices, setServices } = useServiceContext();

  // Przywrócenie szkicu (raz, przy montażu).
  useEffect(() => {
    if (restored.current) return;
    restored.current = true;

    const draft = loadDraft();
    if (!draft) return;

    const services = selectedServices.length ? selectedServices : (draft.services ?? []);
    if (!selectedServices.length && services.length) setServices(services);
    form.reset(
      { ...form.getValues(), ...draft, services, attachments: undefined } as ContactFormValues,
      { keepDefaultValues: true },
    );
  }, [form, selectedServices, setServices]);

  // Zapis zmian z debounce.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const subscription = form.watch((values) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        try {
          const data = { ...(values as ContactFormValues) } as Partial<ContactFormValues>;
          delete data.attachments; // nie zapisujemy pól binarnych
          const payload: StoredDraft = { savedAt: Date.now(), data };
          localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
        } catch {
          // Ignorujemy błędy zapisu (brak miejsca, tryb prywatny itp.).
        }
      }, 400);
    });

    return () => {
      clearTimeout(timer);
      subscription.unsubscribe();
    };
  }, [form]);
};

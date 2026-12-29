"use client";
import { useEffect, useRef } from "react";
import { useServiceContext } from "@/context/ServiceContext";
import type { UseFormReturn } from "react-hook-form";
import type { ContactFormValues } from "@/components/features/contact/contact_form/types";

const DRAFT_KEY = "contactFormDraft";
const DRAFT_TTL = 7 * 24 * 60 * 60 * 1000;
type DraftData = Partial<Omit<ContactFormValues, "attachments" | "privacyPolicy" | "submissionId">>;
interface StoredDraft { savedAt: number; data: DraftData; }
const loadDraft = (): DraftData | null => {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed: StoredDraft = JSON.parse(raw);
    if (!parsed?.savedAt || !parsed.data || typeof parsed.data !== "object" || Date.now() - parsed.savedAt > DRAFT_TTL) {
      localStorage.removeItem(DRAFT_KEY); return null;
    }
    const { data } = parsed;
    if (typeof data.preferredDate === "string") {
      const date = new Date(data.preferredDate);
      data.preferredDate = Number.isNaN(date.getTime()) ? null : date;
    }
    return data;
  } catch { return null; }
};
export const clearFormDraft = () => { try { localStorage.removeItem(DRAFT_KEY); } catch {} };
export const saveFormDraft = (values: Partial<ContactFormValues>) => {
  try {
    const { attachments, privacyPolicy, submissionId, ...data } = values;
    if (!data.location && !data.message && !data.name && !data.phone && !data.email && !data.services?.length && !data.timeline) {
      clearFormDraft(); return;
    }
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ savedAt: Date.now(), data }));
  } catch { /* Storage is optional. */ }
};
export const useFormDraft = (form: UseFormReturn<ContactFormValues>) => {
  const restored = useRef(false);
  const { selectedServices, setServices } = useServiceContext();
  useEffect(() => {
    if (restored.current) return;
    restored.current = true;
    const draft = loadDraft();
    if (!draft) return;
    const services = selectedServices.length ? selectedServices : (Array.isArray(draft.services) ? draft.services : []);
    if (!selectedServices.length && services.length) setServices(services);
    form.reset({ ...form.getValues(), ...draft, services, attachments: undefined, privacyPolicy: false as unknown as true, submissionId: undefined }, { keepDefaultValues: true });
  }, [form, selectedServices, setServices]);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let dirty = false;
    const flush = () => { if (dirty) { saveFormDraft(form.getValues()); dirty = false; } };
    const sub = form.watch(() => {
      dirty = true;
      clearTimeout(timer);
      timer = setTimeout(flush, 250);
    });
    window.addEventListener("pagehide", flush);
    return () => {
      clearTimeout(timer); flush(); sub.unsubscribe();
      window.removeEventListener("pagehide", flush);
    };
  }, [form]);
};

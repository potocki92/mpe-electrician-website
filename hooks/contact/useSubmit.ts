"use client";
import { useRef, useState } from "react";
import type { ContactFormValues } from "@/components/features/contact/contact_form/types";
import { useServiceContext } from "@/context/ServiceContext";
import { trackEvent } from "@/lib/analytics/client/event.client";
import { submitContact } from "@/lib/api/api";
import { getSubmissionId, clearSubmissionId } from "@/lib/contact/submission-id";
import { clearFormDraft, saveFormDraft } from "./useFormDraft";

function localDraftStorage(): Storage | null {
  try { return window.localStorage; } catch { return null; }
}

export const useContactSubmit = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const inFlight = useRef(false);
  const submissionId = useRef<string | null>(null);
  const { setServices } = useServiceContext();

  const onFinalSubmit = async (data: ContactFormValues) => {
    if (inFlight.current) return { success: false };
    inFlight.current = true;
    setIsSubmitting(true);
    setErrorMessage(null);
    const storage = localDraftStorage();
    try {
      const id = submissionId.current ?? getSubmissionId(storage);
      submissionId.current = id;
      saveFormDraft(data);
      trackEvent({ event: "form_submit", formId: "contact" });
      const response = await submitContact({ ...data, submissionId: id });
      if (!response.success) {
        setErrorMessage(response.error || "Nie udało się wysłać zgłoszenia. Spróbuj ponownie.");
        return { success: false };
      }
      if (!response.data?.success || typeof response.data.contactId !== "string") {
        setErrorMessage("Nie udało się potwierdzić zapisu. Spróbuj ponownie — nie utworzymy duplikatu.");
        return { success: false };
      }
      if (!response.data.duplicate) trackEvent({ event: "contact_form_success", page: "/" });
      clearSubmissionId(storage, id);
      submissionId.current = null;
      clearFormDraft();
      setServices([]);
      setIsSuccess(true);
      return { success: true };
    } catch {
      setErrorMessage("Nie udało się potwierdzić wysyłki. Spróbuj ponownie — Twoje dane nie znikną.");
      return { success: false };
    } finally {
      inFlight.current = false;
      setIsSubmitting(false);
    }
  };
  return {
    isSubmitting, isSuccess, errorMessage, onFinalSubmit,
    resetStatus: () => { setIsSuccess(false); setErrorMessage(null); },
  };
};


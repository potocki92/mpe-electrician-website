"use client";

import { useState } from "react";

import type { ContactFormValues } from "@/components/features/contact/contact_form/types";
import { useServiceContext } from "@/context/ServiceContext";
import { trackEvent } from "@/lib/analytics/client/event.client";
import { getSessionId } from "@/lib/analytics/client/session.client";
import { submitContact } from "@/lib/api/api";
import { SubmitStatus } from "@/types/types";

import { useBreakpoint } from "../useBreakpoint";

import { clearFormDraft } from "./useFormDraft";

const CONTACT_SUBMITTED_KEY = "contactFormSubmittedAt";
const RESUBMIT_COOLDOWN = 1000 * 60 * 60 * 24; // 24h

/**
 * Sprawdza, czy formularz został wysłany z bieżącej przeglądarki
 * w ciągu ostatnich 24h. Po tym czasie powracający klient może
 * wysłać nowe zapytanie.
 */
const hasAlreadySubmittedForm = (): boolean => {
  if (typeof window === "undefined") return false;

  const raw = localStorage.getItem(CONTACT_SUBMITTED_KEY);
  if (!raw) return false;

  const submittedAt = Number(raw);
  if (!Number.isFinite(submittedAt)) {
    localStorage.removeItem(CONTACT_SUBMITTED_KEY);
    return false;
  }

  const isWithinCooldown = Date.now() - submittedAt < RESUBMIT_COOLDOWN;
  if (!isWithinCooldown) localStorage.removeItem(CONTACT_SUBMITTED_KEY);

  return isWithinCooldown;
};

/**
 * Oznacza formularz jako wysłany w localStorage (znacznik czasu).
 */
const markFormAsSubmitted = (): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(CONTACT_SUBMITTED_KEY, String(Date.now()));
};

/**
 * Obsługuje końcowy submit formularza kontaktowego:
 * - zapis leada,
 * - śledzenie analytics,
 * - reset kontekstu usług,
 * - statusy UI.
 */
export const useContactSubmit = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const [analyticsError, setAnalyticsError] = useState<string | null>(null);
  const { setServices } = useServiceContext();

  const isDesktop = useBreakpoint("lg");
  const deviceType = isDesktop ? "desktop" : "mobile";

  /**
   * Wysyła formularz i zwraca wynik operacji.
   */
  const onFinalSubmit = async (data: ContactFormValues) => {
    if (hasAlreadySubmittedForm()) {
      setSubmitStatus("warning");
      return {
        success: false,
        message:
          "Wysłałeś już zapytanie — odezwiemy się wkrótce. Pilna sprawa? Zadzwoń lub napisz na WhatsApp.",
      };
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setAnalyticsError(null);

    try {
      const sessionId = getSessionId();
      const response = await submitContact(data, sessionId);

      if (!response.success) {
        setSubmitStatus("error");
        setAnalyticsError(response.error);
        return { success: false, message: response.error };
      }

      markFormAsSubmitted();
      clearFormDraft();

      trackEvent({
        event: "form_submit",
        formId: "contact_submit",
        page: window.location.pathname,
        device: deviceType,
        sessionId,
      });

      setServices([]);
      setSubmitStatus("success");

      return {
        success: true,
        leadId: response.data.lead?.id,
        analyticsError,
      };
    } catch (err) {
      console.error("Form submission error:", err);
      setSubmitStatus("error");
      return { success: false, message: "Wystąpił nieoczekiwany błąd." };
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isSubmitting,
    submitStatus,
    isSuccess: submitStatus === "success",
    analyticsError,
    onFinalSubmit,
    resetStatus: () => {
      setSubmitStatus("idle");
      setAnalyticsError(null);
    },
  };
};

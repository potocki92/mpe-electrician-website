"use client";

import { useState } from "react";

import { ContactFormValues } from "@/components/organisms/contact-form/contactSchema";
import { useServiceContext } from "@/context/ServiceContext";
import { trackEvent } from "@/lib/analytics/client/event.client";
import { submitContact } from "@/lib/api/api";
import { SubmitStatus } from "@/types/types";

import { useBreakpoint } from "../useBreakpoint";


/**
 * Custom hook to handle contact form submission
 * - Saves lead to Supabase
 * - Tracks analytics after successful lead save
 * - Handles all errors via `createAppError`
 *
 * @returns Object containing submission state and actions:
 * - `isSubmitting`: boolean indicating if submission is in progress
 * - `submitStatus`: "idle" | "success" | "warning" | "error"
 * - `isSuccess`: boolean, alias for submitStatus === "success"
 * - `analyticsError`: string | null, message if analytics failed
 * - `onFinalSubmit(data)`: function to submit the form
 * - `resetStatus()`: resets submit status and analytics error
 */
export const useContactSubmit = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const [analyticsError, setAnalyticsError] = useState<string | null>(null);
  const { setServices } = useServiceContext();

  const isDesktop = useBreakpoint("lg");
  const deviceType = isDesktop ? "desktop" : "mobile";

  const onFinalSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setAnalyticsError(null);

    try {
      // 1️⃣ Save lead to Supabase
      const response = await submitContact(data);

      if (!response.success) {
        setSubmitStatus("error");
        setAnalyticsError(response.error);
        return { success: false, message: response.error };
      }

      // 2️⃣ Track analytics after successful lead save
      try {
        await trackEvent({
          event: "form_submit",
          formId: "contact_submit",
          page: window.location.pathname,
          device: deviceType,
          sessionId: window.navigator?.userAgent,
        });
      } catch (err) {
        console.error("Analytics tracking failed:", err);
        setAnalyticsError(
          `Nie udało się wysłać danych do analityki: form_submit na stronie ${window.location.pathname}`,
        );
      }

      // 3️⃣ Reset services context
      setServices([]);
      setSubmitStatus("success");

      return {
        success: true,
        leadId: response.data.lead?.id,
        analyticsError: analyticsError,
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

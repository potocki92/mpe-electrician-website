"use client";

import { useState } from "react";
import { ContactFormValues } from "@/components/organisms/contact-form/contactSchema";
import { useServiceContext } from "@/context/ServiceContext";
import { trackEvent } from "@/lib/analytics";
import { SubmitStatus } from "@/types/types";
import { submitContact } from "@/lib/api/api";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { createAppError } from "@/lib/error/error.utils";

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
        throw createAppError({
          registryKey: "CONTACT_SUBMIT_ERROR",
          meta: { response },
        });
      }

      const leadId = response.data.lead?.id;
      if (!leadId) {
        throw createAppError({
          registryKey: "CONTACT_SUBMIT_ERROR",
          userMessage: "Lead ID is missing after save",
          meta: { response },
        });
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
        const appErr = createAppError({
          registryKey: "ANALYTICS_ERROR",
          userMessage: `Failed to send analytics event: form_submit on page ${window.location.pathname}`,
          message: (err as any)?.message,
          meta: {
            originalError: err,
            event: "form_submit",
            formId: "contact_submit",
            page: window.location.pathname,
            device: deviceType,
          },
        });

        console.error(appErr.toString(), appErr.meta);
        setAnalyticsError(appErr.userMessage);
      }

      // 3️⃣ Reset services context
      setServices([]);

      setSubmitStatus(analyticsError ? "warning" : "success");

      return { success: true, leadId, analyticsError: analyticsError || null };
    } catch (err) {
      const appErr = createAppError({
        registryKey: "CONTACT_SUBMIT_ERROR",
        message: (err as any)?.message,
        meta: { originalError: err },
      });

      console.error(appErr.toString(), appErr.meta);
      setSubmitStatus("error");

      return { success: false, message: appErr.userMessage };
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
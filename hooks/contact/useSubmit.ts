"use client";

import { useState } from "react";
import { ContactFormValues } from "@/components/organisms/contact-form/contactSchema";
import { useServiceContext } from "@/context/ServiceContext";
import { trackEvent } from "@/lib/analytics";
import { SubmitStatus } from "@/types/types";
import { submitContact } from "@/lib/api/api";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { createAppError } from "@/lib/error/error.utils";
import { ERROR_REGISTRY } from "@/lib/error/error.registry";

export const useContactSubmit = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const { setServices } = useServiceContext();

  // 🔹 używamy breakpoints do wykrycia device
  const isDesktop = useBreakpoint("lg"); // np. lg = 1024px
  const deviceType = isDesktop ? "desktop" : "mobile";

  const onFinalSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // 1️⃣ Zapis lead w Supabase
      const response = await submitContact(data);

      if (!response.success) {
        throw createAppError({
            registryKey: "CONTACT_SUBMIT_ERROR",
            meta: { response },
        })
      }
      const leadId = response.data.lead?.id;
      if (!leadId) {
        throw createAppError({
          registryKey: "CONTACT_SUBMIT_ERROR",
          userMessage: "Brak ID leada po zapisie",
          meta: { response },
        })
      }

      // 2️⃣ Track analytics dopiero po poprawnym zapisie lead
      trackEvent({
        event: "form_submit",
        formId: "contact_submit",
        page: window.location.pathname,
        device: deviceType,
        sessionId: window.navigator?.userAgent, // opcjonalnie
      }).catch((err) =>
        console.error("[Analytics] trackEvent failed", err)
      );

      // 3️⃣ Reset services context i status submit
      setServices([]);
      setSubmitStatus("success");

      return { success: true, leadId };
    } catch (err) {
      catch (err: any) {
        const appErr =
        err instanceof Error && "icon" in err
        ? err
      : createAppError({
          registryKey: "CONTACT_SUBMIT_ERROR",
          message: err?.message,
          meta: { originalError: err },
        });

  // Logujemy centralnie AppError
  console.error(appErr.toString(), appErr.meta);

  // Aktualizacja statusu submit
  setSubmitStatus("error");

  return { success: false, message: appErr.userMessage };
}
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isSubmitting,
    submitStatus,
    isSuccess: submitStatus === "success",
    onFinalSubmit,
    resetStatus: () => setSubmitStatus("idle"),
  };
};
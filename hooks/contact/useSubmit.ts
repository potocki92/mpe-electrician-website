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

      // 2️⃣ Track analytics do zapisie lead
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
            userMessage: `Nie udało się wysłać eventu analytics: form_submit na stronie ${window.location.pathname}`,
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
    
    setServices([]);
    setSubmitStatus("success");

    return { success: true, leadId };
 } catch (err) {
    const appErr = createAppError({
        registryKey: "CONTACT_SUBMIT_ERROR",
        message: (err as any)?.message,
        meta: { originalError: err },
    });
    console.error(appErr.toString(), appErr.meta);
    setSubmitStatus("error");
    return { success: false, message: appErr.userMessage };
}
     finally {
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
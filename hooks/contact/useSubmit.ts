"use client";

import { useState } from "react";

import { ContactFormValues } from "@/components/organisms/contact-form/contactSchema";
import { useServiceContext } from "@/context/ServiceContext";
import { trackEvent } from "@/lib/analytics";
import {  SubmitStatus } from "@/types/types";

export const useContactSubmit = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const { setServices } = useServiceContext();

  const onFinalSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");

    trackEvent({
      event: "form_submit",
      formId: "contact_submit",
      page: window.location.pathname,
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Server responded with error");

      const json = await response.json();
      console.log("API response:", json);

      const leadId = json?.lead?.id;
      if (!leadId) throw new Error("Lead ID missing");

      await fetch("/api/send-notification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId,
          serviceNames: data.services || [],
        }),
      });

      setServices([]);
      setSubmitStatus("success");
      return { success: true, leadId };
    } catch (err) {
      console.error("Błąd wysyłania formularza:", err);
      setSubmitStatus("error");
      return { success: false };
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

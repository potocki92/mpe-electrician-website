"use client";
import { useState } from "react";

import { useServiceContext } from "@/context/ServiceContext";
import { trackEvent } from "@/lib/analytics";
import { ContactFormData, SubmitStatus } from "@/types/types";

export const useContactSubmit = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const { setServices } = useServiceContext();

  const onSubmit = async (data: ContactFormData) => {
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

      const { leadId } = await response.json();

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
    onSubmit,
    isSuccess: submitStatus === "success",
    resetStatus: () => setSubmitStatus("idle"),
  };
};
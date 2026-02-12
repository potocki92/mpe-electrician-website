"use client";
import { format } from "date-fns";
import { useState } from "react";

import { useServiceContext } from "@/context/ServiceContext";
import { trackEvent } from "@/lib/analytics";
import { leadsService } from "@/lib/supabase/leads-service";
import { ContactFormData, SubmitStatus } from "@/types/types";

import { useServices } from "../service/useServices";

export const useContactSubmit = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const { setServices } = useServiceContext();
  const { services } = useServices();
  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");
// 🔹 1. FORM START (intencja)
    trackEvent({
      event: "form_submit",
      formId: "contact_submit",
      page: window.location.pathname,
    })

    try {
      let fileUrl = null;
      if (data.attachments) {
        fileUrl = await leadsService.uploadAttachment(data.attachments);
      }

      const leadPayload = {
        lead: {
          name: data.name,
          phone: data.phone,
          email: data.email,
          service_type: data.services || [],
          message: data.message || "",
          file_url: fileUrl,
          preferred_date: data.preferredDate
            ? format(data.preferredDate, "yyyy-MM-dd")
            : null,
        },
        serviceNames: data.services.map((id) => {
          const s = services.find((item) => String(item.id) === String(id));
          return s ? s.title : id;
        }),
      };

      console.log(leadPayload.lead);

      await leadsService.createLead(leadPayload.lead as any);

      await fetch("/api/send-notification", {
        method: "POST",
        body: JSON.stringify({ ...leadPayload, photoUrl: fileUrl }),
      });

      setServices([]);
      setSubmitStatus("success");
      return true;
    } catch (err) {
      console.error("Błąd wysyłania formularza:", err);
      setSubmitStatus("error");
      return false;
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

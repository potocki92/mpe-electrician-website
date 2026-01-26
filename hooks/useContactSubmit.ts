"use client";
import { useState } from "react";
import { leadsService } from "@/lib/supabase/leads-service";
import { format } from "date-fns";
import { ContactFormData, SubmitStatusType } from "@/types/types";

export function useContactSubmit() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatusType>("idle");

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      let fileUrl = null;
      if (data.file) {
        fileUrl = await leadsService.uploadAttachment(data.file);
      }

      const leadPayload = {
        name: data.name,
        phone: data.phone,
        email: data.email,
        service_type: data.serviceType,
        message: data.message || "",
        file_url: fileUrl,
        preferred_date: data.preferredDate
          ? format(data.preferredDate, "yyyy-MM-dd")
          : null,
      };

      await leadsService.createLead(leadPayload);

      await fetch("/api/send-notification", {
        method: "POST",
        body: JSON.stringify({ lead: { ...leadPayload, photoUrl: fileUrl } }),
      });

      setSubmitStatus("success");
      return true;
    } catch (err) {
      setSubmitStatus("error");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return { isSubmitting, submitStatus, onSubmit };
}

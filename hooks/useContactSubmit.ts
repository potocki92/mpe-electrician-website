"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { format } from "date-fns";
import { pl } from "date-fns/locale";
import { ContactFormData } from "@/components/contact/contactSchema";

export function useContactSubmit() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [isUploading, setIsUploading] = useState(false);

  const uploadPhoto = async (photoFile: File): Promise<string | null> => {
    setIsUploading(true);
    try {
      const supabase = createClient();
      const fileExt = photoFile.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

      const { error } = await supabase.storage
        .from("lead-photos")
        .upload(fileName, photoFile);

      if (error) throw error;

      const { data } = supabase.storage
        .from("lead-photos")
        .getPublicUrl(fileName);

      return data.publicUrl;
    } catch (error) {
      console.error("Photo upload failed:", error);
      return null;
    } finally {
      setIsUploading(false);
    }
  };

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      let photoUrl = null;
      if (data.photo) {
        photoUrl = await uploadPhoto(data.photo);
      }

      const supabase = createClient();
      const preferredDateStr = data.preferredDate
        ? data.preferredDate.toISOString().split("T")[0]
        : null;

      const { error } = await supabase.from("leads").insert({
        name: data.name,
        phone: data.phone,
        email: data.email,
        service_type: data.serviceType,
        preferred_date: preferredDateStr,
        message: data.message || "",
        photo_url: photoUrl,
      });

      if (error) throw error;

      await fetch("/api/send-notification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lead: {
            ...data,
            preferredDate: data.preferredDate
              ? format(data.preferredDate, "d MMMM yyyy", { locale: pl })
              : null,
            photoUrl,
          },
        }),
      });

      setSubmitStatus("success");
      return true;
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitStatus("error");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return { isSubmitting, isUploading, submitStatus, setSubmitStatus, onSubmit };
}

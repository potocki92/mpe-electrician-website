"use client";
import { useEffect } from "react";
import { useFormContext } from "react-hook-form";

import { ContactFormData } from "@/types/types";

const STORAGE_KEY = "contact_form_draft";

export const useContactDraft = () => {
  const { watch, reset } = useFormContext<ContactFormData>();

  useEffect(() => {
    const draft = localStorage.getItem(STORAGE_KEY);
    if (draft) reset(JSON.parse(draft));
  }, [reset]);

  useEffect(() => {
    const subscription = watch((value) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    });

    return () => subscription.unsubscribe();
  }, [watch]);
}

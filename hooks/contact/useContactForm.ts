"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { ContactFormSchema } from "@/components/organisms/contact-form/contactSchema";
import { useContactSubmit } from "@/hooks/contact";
import { ContactFormData } from "@/types/types";

interface UseContactFormProps {
  onSuccessClose?: () => void;
  onSuccess?: () => void;
}

export const useContactForm = ({
  onSuccessClose,
  onSuccess,
}: UseContactFormProps = {}) => {
  const [showModal, setShowModal] = useState(false);
  const { onSubmit } = useContactSubmit();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(ContactFormSchema),
    mode: "onChange",
    shouldUnregister: true,
    defaultValues: {
      services: [],
      privacyPolicy: true,
      clientType: "private",
      preferredDate: null,
    },
  });

  const handleSubmit = async (data: ContactFormData) => {
    const ok = await onSubmit(data);

    if (!ok) return;

    form.reset();
    onSuccessClose?.();
    onSuccess?.();
    setShowModal(true);
  };

  return {
    form,
    showModal,
    setShowModal,
    handleSubmit,
  };
};

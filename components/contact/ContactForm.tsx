"use client";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServiceContext } from "@/context/ServiceContext";
import { useServices } from "@/hooks/useServices";

import { useContactSubmit } from "@/hooks/useContactSubmit";
import { ContactFormData } from "@/types/types";
import { ContactButton, ContactCalendar, ContactErrorStatus, ContactFileUpload, contactFormSchema, ContactMessage, ContactPersonalDetails, ContactServiceSelect, ContactThankYouModal } from "@/components/contact";

export function ContactForm() {
  const { selectedServices, toggleService, setServices } = useServiceContext();
  const { services } = useServices();
  const [showModal, setShowModal] = useState(false);
  const { isSubmitting, submitStatus, onSubmit } = useContactSubmit();

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      serviceType: [],
      message: "",
    },
  });

  const messageValue = watch("message") || "";

  useEffect(() => {
    setValue("serviceType", selectedServices, { shouldValidate: true });
  }, [selectedServices, setValue]);

  useEffect(() => {
    const prefixMarker = "Dzień dobry, proszę o wycenę następujących usług:";
    const serviceList =
      selectedServices.length > 0
        ? `${prefixMarker} ${selectedServices.join(", ")}.`
        : "";

    const userPart = messageValue.includes(prefixMarker)
      ? messageValue.split("\n\n")[1] || ""
      : messageValue;

    const newMessage = serviceList ? `${serviceList}\n\n${userPart}` : userPart;

    if (newMessage !== messageValue) {
      setValue("message", newMessage);
    }
  }, [selectedServices]);

  const onFormSubmit = async (data: ContactFormData) => {
    const success = await onSubmit(data);
    if (success) {
      setShowModal(true);
      reset();
      setServices([]);
    }
  };

  return (
    <>
      <ContactThankYouModal isOpen={showModal} onClose={() => setShowModal(false)} />

      <section className="max-w-2xl mx-auto p-8 mb-15 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm shadow-2xl">
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-8">
          <ContactPersonalDetails register={register} errors={errors} />
          <Controller
            control={control}
            name="preferredDate"
            render={({ field }) => (
              <ContactCalendar value={field.value} onChange={field.onChange} />
            )}
          />
          <ContactServiceSelect
            services={services}
            selectedServices={selectedServices}
            toggleService={toggleService}
            errors={errors}
          />

          <Controller
            control={control}
            name="file"
            render={({ field }) => (
              <ContactFileUpload
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
          <ContactMessage register={register} />
          <ContactButton isSubmitting={isSubmitting} />
          <ContactErrorStatus submitStatus={submitStatus} />
        </form>
      </section>
    </>
  );
}

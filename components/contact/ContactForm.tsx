"use client";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServiceContext } from "@/context/ServiceContext";
import { useServices } from "@/hooks/useServices";
import { useContactSubmit } from "@/hooks/useContactSubmit";
import { ContactFormData } from "@/types/types";
import {
  ContactButton,
  ContactCalendar,
  ContactErrorStatus,
  ContactFileUpload,
  contactFormSchema,
  ContactMessage,
  ContactPersonalDetails,
  ContactServiceSelect,
  ContactThankYouModal,
} from "@/components/contact";
import { Button } from "../ui/button";
import { ContactPrivacyCheckbox } from "./form-parts/ContactPrivacyCheckbox";

export function ContactForm() {
  const [step, setStep] = useState(1);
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
    trigger,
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

  // Synchronizacja usług z kontekstem
  useEffect(() => {
    setValue("serviceType", selectedServices, { shouldValidate: true });
  }, [selectedServices, setValue]);

  // Logika walidacji kroków
  const nextStep = async () => {
    let fieldsToValidate: any[] = [];
    if (step === 1) fieldsToValidate = ["serviceType", "preferredDate"];
    if (step === 2) fieldsToValidate = ["message"];

    const isValid = await trigger(fieldsToValidate);
    if (isValid) setStep((prev) => prev + 1);
  };

  const prevStep = () => setStep((prev) => prev - 1);

  const onFormSubmit = async (data: ContactFormData) => {
    const success = await onSubmit(data);
    if (success) {
      setShowModal(true);
      reset();
      setServices([]);
      setStep(1);
    }
  };

  return (
    <>
      <ContactThankYouModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />

      <section className="max-w-2xl mx-auto p-8 mb-15 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm shadow-2xl">
        {/* Wskaźnik postępu */}
        <div className="flex justify-between mb-8 px-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 mx-1 rounded-full transition-colors duration-300 ${s <= step ? "bg-yellow-500" : "bg-white/10"}`}
            />
          ))}
        </div>

        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-8">
          {/* KROK 1: Wybór usług i daty */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-xl font-semibold mb-6 text-white">
                W czym możemy pomóc?
              </h3>
              <ContactServiceSelect
                services={services}
                selectedServices={selectedServices}
                toggleService={toggleService}
                errors={errors}
              />
              <div className="mt-8">
                <label className="block text-sm font-medium mb-4 text-gray-300">
                  Preferowana data realizacji
                </label>
                <Controller
                  control={control}
                  name="preferredDate"
                  render={({ field }) => (
                    <ContactCalendar
                      value={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
              </div>
            </div>
          )}

          {/* KROK 2: Szczegóły i pliki */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-xl font-semibold mb-6 text-white">
                Opisz szczegóły
              </h3>
              <ContactMessage register={register} />
              <div className="mt-6">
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
              </div>
            </div>
          )}

          {/* KROK 3: Dane kontaktowe */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-xl font-semibold mb-6 text-white">
                Dane kontaktowe
              </h3>
              <ContactPersonalDetails register={register} errors={errors} />
              <ContactPrivacyCheckbox register={register} errors={errors} />
            </div>
          )}

          {/* Nawigacja przycisków */}
          <div className="flex gap-4 pt-4">
            {step > 1 && (
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                className="flex-1 cursor-pointer"
              >
                Wstecz
              </Button>
            )}

            {step < 3 ? (
              <Button
                type="button"
                onClick={nextStep}
                className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-bold cursor-pointer"
              >
                Dalej
              </Button>
            ) : (
              <div className="flex-1">
                <ContactButton isSubmitting={isSubmitting} />
              </div>
            )}
          </div>

          <ContactErrorStatus submitStatus={submitStatus} />
        </form>
      </section>
    </>
  );
}

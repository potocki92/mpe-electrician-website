"use client";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContactFormData } from "@/types/types";
import { ContactFormSchema, ContactThankYouModal } from "@/components/contact";
import { useContactSteps } from "@/hooks/useContactSteps";
import { ContactStepIndicator } from "../atoms/ContactStepIndicator";
import { ContactStepNavigation } from "../molecules/ContactStepNavigation";
import { useContactFormSubmit } from "@/hooks/useContactFormSubmit";
import { ContactStepOne, ContactStepThree, ContactStepTwo } from "../molecules";

export const ContactForm = () => {
  const [showModal, setShowModal] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(ContactFormSchema),
  });

  const { step, nextStep, prevStep, resetSteps, totalSteps } = useContactSteps(
    form.trigger,
  );
  const { submit, isSuccess, resetSubmitState } = useContactFormSubmit();
  const onSubmit = async (data: ContactFormData) => {
    const ok = await submit(data);
    if (ok) {
      form.reset();
      resetSteps();
    }
  };
  // const onFormSubmit = async (data: ContactFormData) => {
  //   const success = await onSubmit(data);
  //   if (success) {
  //     setShowModal(true);
  //     reset();
  //     setServices([]);
  //     setStep(1);
  //   }
  // };

  return (
    <>
      <ContactThankYouModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />

      <section
        aria-labelledby="contact-form-title"
        className="max-w-2xl mx-auto p-8 mb-15 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm shadow-2xl"
      >
        <h2 id="contact-form-title" className="sr-only">
          Formularz kontaktowy
        </h2>
        <ContactStepIndicator step={step} totalSteps={totalSteps} />
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {step === 1 && <ContactStepOne />}
            {step === 2 && <ContactStepTwo />}
            {step === 3 && <ContactStepThree />}

            <ContactStepNavigation
              step={step}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          </form>
        </FormProvider>
      </section>
    </>
  );
};

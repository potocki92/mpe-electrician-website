"use client";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContactFormData } from "@/types/types";
import {
  ContactFormSchema,
  ContactThankYouModal,
} from "@/components/contact/organisms/form";
import { useContactSteps } from "@/hooks/contact/useContactSteps";
import { ContactStepIndicator } from "@/components/contact/atoms/ui";
import {
  ContactStepOne,
  ContactStepThree,
  ContactStepTwo,
} from "@/components/contact/molecules/steps";
import { useContactSubmit } from "@/hooks/contact/useContactSubmit";
import { ContactStepNavigation } from "@/components/contact/molecules/navigation";

export const ContactForm = () => {
  const [showModal, setShowModal] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      serviceType: [],
      preferredDate: undefined,
      message: "",
      name: "",
      email: "",
      phone: "",
      privacyPolicy: undefined,
    },
  });

  const { step, nextStep, prevStep, resetSteps, totalSteps } = useContactSteps(
    form.trigger,
  );
  const { onSubmit, isSubmitting } = useContactSubmit();
  const handleFormSubmit = async (data: ContactFormData) => {
    const ok = await onSubmit(data);
    if (ok) {
      form.reset();
      resetSteps();
      setShowModal(true);
    }
  };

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
          <form
            onSubmit={form.handleSubmit(handleFormSubmit, (errors) =>
              console.log("Błędy walidacji:", errors),
            )}
            className="space-y-8"
          >
            {step === 1 && <ContactStepOne />}
            {step === 2 && <ContactStepTwo />}
            {step === 3 && <ContactStepThree />}

            <ContactStepNavigation
              step={step}
              isSubmitting={isSubmitting}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          </form>
        </FormProvider>
      </section>
    </>
  );
};

"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/molecules/form";
import { ContactFormData } from "@/types/types";
import {
  ContactFormSchema,
  ContactThankYouModal,
} from "@/components/contact/organisms/form";
import { useContactSteps } from "@/hooks/contact/useContactSteps";
import { useContactSubmit } from "@/hooks/contact/useContactSubmit";
import { ContactStepIndicator } from "@/components/contact/atoms/ui";
import { ContactStepNavigation } from "@/components/contact/molecules/navigation";
import { useState } from "react";
import ContactStepOne from "./ContactStepOne";
import ContactStepTwo from "./ContactStepTwo";
import ContactStepThree from "./ContactStepThree";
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

        <Form
          form={form}
          onSubmit={handleFormSubmit}
          className="mt-8 space-y-8"
        >
          <div className="min-h-[400px]">
            {step === 1 && <ContactStepOne />}
            {step === 2 && <ContactStepTwo />}
            {step === 3 && <ContactStepThree />}
          </div>

          <ContactStepNavigation
            step={step}
            totalSteps={totalSteps}
            isSubmitting={isSubmitting}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        </Form>
      </section>
    </>
  );
};

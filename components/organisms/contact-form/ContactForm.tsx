"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/molecules/form";
import { ContactFormData } from "@/types/types";
import { useContactSteps } from "@/hooks/contact/useContactSteps";
import { useContactSubmit } from "@/hooks/contact/useContactSubmit";
import { ContactStepIndicator } from "@/components/contact/atoms/ui";
import { ContactStepNavigation } from "@/components/contact/molecules/navigation";
import { useState } from "react";
import ContactStepOne from "../../molecules/step/ContactStepOne";
import ContactStepTwo from "../../molecules/step/ContactStepTwo";
import ContactStepThree from "../../molecules/step/ContactStepThree";
import { ContactFormSchema } from "./contactSchema";
import { ContactThankYouModal } from "@/components/molecules/ContactThankYouModal";
import { Step } from "@/components/molecules/step";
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

      <Step aria-labelledby="contact-form-title">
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
      </Step>
    </>
  );
};

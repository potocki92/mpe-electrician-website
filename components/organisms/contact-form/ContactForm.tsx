"use client";
import { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Form } from "@/components/molecules/form";
import { Step } from "@/components/molecules/step";
import { ContactThankYouModal } from "@/components/molecules/ContactThankYouModal";

import { ContactFormData } from "@/types/types";
import { ContactFormSchema } from "./contactSchema";
import { useContactSteps } from "@/hooks/contact/useContactSteps";
import { useContactSubmit } from "@/hooks/contact/useContactSubmit";

import { StepOne, StepTwo, StepThree } from "./steps";

export const ContactForm = () => {
  const [showModal, setShowModal] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(ContactFormSchema),
    mode: "onChange",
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
  const stepControls = useContactSteps(form.trigger);

  const { onSubmit, isSubmitting } = useContactSubmit();

  const renderStep = useMemo(() => {
    switch (stepControls.step) {
      case 1:
        return <StepOne />;
      case 2:
        return <StepTwo />;
      case 3:
        return <StepThree />;
      default:
        return null;
    }
  }, [stepControls.step]);

  const handleFormSubmit = async (data: ContactFormData) => {
    const ok = await onSubmit(data);
    if (ok) {
      form.reset();
      stepControls.resetSteps();
      setShowModal(true);
    }
  };

  return (
    <>
      <ContactThankYouModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />

      <Step {...stepControls} aria-labelledby="contact-form-title">
        <h2 id="contact-form-title" className="sr-only">
          Formularz kontaktowy
        </h2>

        <Step.Indicator />

        <Form
          form={form}
          onSubmit={handleFormSubmit}
          className="mt-8 space-y-8"
        >
          <Step.Content>
            <Step.Transition stepKey={stepControls.step}>
              {renderStep}
            </Step.Transition>
          </Step.Content>

          <Step.Navigation />
        </Form>
      </Step>
    </>
  );
};

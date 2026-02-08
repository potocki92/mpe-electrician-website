"use client";
import { useQueryState, parseAsInteger } from 'nuqs'; 
import { ContactFormData } from "@/types/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ContactFormSchema } from "./contactSchema";
import { Step } from "@/components/molecules/step";
import { useContactSubmit, useSteps } from "@/hooks/contact";
import { Form } from "@/components/molecules/form";
import { useStepRender } from "@/hooks/useStepRender";
import { CONTACT_STEPS_CONFIG } from "@/constants/contact";
import { useEffect, useMemo } from "react";
import { useState } from "react";
import { ContactThankYouModal } from "@/components/molecules/ContactThankYouModal";

export const ContactForm = () => {
  const [stepQuery, setStepQuery] = useQueryState(
    'step', 
    parseAsInteger.withDefault(1).withOptions({ shallow: false }) 
  );
  const form = useForm<ContactFormData>({
    resolver: zodResolver(ContactFormSchema),
    mode: "onChange",
    shouldUnregister: false,
    defaultValues: {
      services: [],
      privacyPolicy: true,
      clientType: "private",
    },
  });
  const [showModal, setShowModal] = useState(false);
  const stepControls = useSteps(form.trigger, CONTACT_STEPS_CONFIG);

  const stepsContent = useMemo(() => {useEffect(() => {
    if (stepQuery !== stepControls.step) {
      // Zakładamy, że useSteps udostępnia metodę goToStep lub po prostu 
      // musimy zsynchronizować stan nuqs przy zmianie w stepControls
      setStepQuery(stepControls.step);
    }
  }, [stepControls.step, setStepQuery, stepQuery]);
    return CONTACT_STEPS_CONFIG.reduce(
      (acc, stepConfig) => {
        acc[stepConfig.step] = stepConfig.component();
        return acc;
      },
      {} as Record<number, React.ReactNode>,
    );
  }, []);
  const values = form.watch();
  console.log("Aktualne wartości formularza:", values);
  const { renderStep } = useStepRender(stepControls.step, stepsContent);
  const { onSubmit } = useContactSubmit();
  const handleFormSubmit = async (data: ContactFormData) => {
    console.log("Dane gotowe do wysyłki:", data);
    const ok = await onSubmit(data);
    if (ok) {
      form.reset();
      stepControls.resetSteps();
      setStepQuery(null); 
      setShowModal(true);
    }
  };

  return (
    <>
      <ContactThankYouModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
      <Step {...stepControls}>
        <Step.Indicator />

        <Form form={form} onSubmit={handleFormSubmit}>
          <Step.Content>
            <Step.Transition stepKey={stepControls.step}>
              {renderStep()}
            </Step.Transition>
          </Step.Content>
          <Step.Navigation />
        </Form>
      </Step>
    </>
  );
};

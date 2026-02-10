"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";

import { ContactThankYouModal } from "@/components/molecules/ContactThankYouModal";
import { Form } from "@/components/molecules/form";
import { Step } from "@/components/molecules/step";
import { CONTACT_STEPS_CONFIG } from "@/constants/contact";
import { useContactSubmit, useSteps } from "@/hooks/contact";
import { useStepRender } from "@/hooks/useStepRender";
import { ContactFormData, RawStepConfig } from "@/types/types";

import { ContactFormSchema } from "./contactSchema";

interface ContactFormProps {
  onSuccessClose?: () => void;
  currentStep?: number;
  onStepChange?: (direction: "next" | "prev") => void;
  config?: RawStepConfig;
}

export const ContactForm = ({ onSuccessClose }: ContactFormProps) => {
  const [showModal, setShowModal] = useState(false);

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

  const stepControls = useSteps(form.trigger, CONTACT_STEPS_CONFIG);

  const stepsContent = useMemo(() => {
    return CONTACT_STEPS_CONFIG.reduce(
      (acc, stepConfig) => {
        acc[stepConfig.step] = stepConfig.component();
        return acc;
      },
      {} as Record<number, React.ReactNode>,
    );
  }, []);

  const { renderStep } = useStepRender(stepControls.step, stepsContent);
  const { onSubmit } = useContactSubmit();

  const handleFormSubmit = async (data: ContactFormData) => {
    const ok = await onSubmit(data);
    if (ok) {
      form.reset();
      stepControls.resetSteps();
      if (onSuccessClose) onSuccessClose();
      setShowModal(true);
    }
  };

  return (
    <>
      <ContactThankYouModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
      <div className="flex flex-col h-full pb-6">
        <Step {...stepControls}>
          <Step.Indicator className="mb-6" />
          <Form
            form={form}
            onSubmit={handleFormSubmit}
            className="flex flex-col flex-1"
          >
            <Step.Content className="flex-1">
              <Step.Transition stepKey={stepControls.step} className="min-h-75">
                {renderStep()}
              </Step.Transition>
            </Step.Content>

            <div className="mt-8 pt-4 border-t border-border/40">
              <Step.Navigation />
            </div>
          </Form>
        </Step>
      </div>
    </>
  );
};

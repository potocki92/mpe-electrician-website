"use client";

/*
import { ReactNode } from "react";
import { createPortal } from "react-dom";

import { Form } from "@/components/molecules/form";
import { Step } from "@/components/molecules/step";

import { StepNavigation } from "./steps/StepNavigation";

interface ContactFormLayoutProps {
  form: any;
  stepControls: {
    step: number;
    totalSteps: number;
    nextStep: () => void;
    prevStep: () => void;
    resetSteps?: () => void;
    isLastStep?: boolean;
  };
  renderStep: ReactNode;
  onSubmit: (data: any) => void;
  portalElement: HTMLElement | null;
  children?: React.ReactNode;
}

export const ContactFormLayout = ({
  form,
  stepControls,
  renderStep,
  onSubmit,
  portalElement,
  children,
}: ContactFormLayoutProps) => {
  const navigationContent = (
    <div
      className={
        portalElement ? "" : "mt-8 pt-4 border-t border-border/40"
      }
    >
      <StepNavigation />
    </div>
  );

  return (
    <>
      {children}

      <div className="flex flex-col min-h-full">
        <Step {...stepControls}>
          <Step.Indicator className="mb-6" />

          <Form
            form={form}
            onSubmit={onSubmit}
            className="flex flex-col flex-1"
          >
            <Step.Content className="flex-1">
              <Step.Transition
                stepKey={stepControls.step}
                className="min-h-75"
              >
                {renderStep}
              </Step.Transition>
            </Step.Content>

            {portalElement
              ? createPortal(navigationContent, portalElement)
              : navigationContent}
          </Form>
        </Step>
      </div>
    </>
  );
};
*/

"use client";

import { FormProvider } from "react-hook-form";
import { useMultiStepForm } from "@/hooks/useMultiStepForm";
import { ContactFormLayout } from "./ContactFormLayout";
import { CONTACT_STEPS_CONFIG } from "@/constants/contact";
import { ContactFormSchema } from "./contactSchema";

const DEFAULT_VALUES = {
  clientType: "private",
  packageId: null,
  services: [],
  location: "",
  timeline: undefined,
  preferredDate: null,
  message: "",
  attachments: null,
  name: "",
  phone: "",
  email: "",
  privacyPolicy: false,
};

export const MultiStepContactForm = () => {
  const {
    form,
    step,
    totalSteps,
    isLastStep,
    nextStep,
    prevStep,
    isSubmitting,
  } = useMultiStepForm({
    schema: ContactFormSchema,
    defaultValues: DEFAULT_VALUES,
    steps: [
      {
        fields: ["clientType", "packageId", "services", "location"],
      },
      {
        fields: ["timeline", "preferredDate", "message", "attachments"],
      },
      {
        fields: ["name", "phone", "email", "privacyPolicy"],
      },
    ],
    onSubmit: async (data) => {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("API error");
      }
    },
  });

  const CurrentStepComponent = CONTACT_STEPS_CONFIG[step].component;

  return (
    <FormProvider {...form}>
      <ContactFormLayout
        form={form}
        stepControls={{
          step,
          totalSteps,
          nextStep,
          prevStep,
          isLastStep,
        }}
        renderStep={<CurrentStepComponent />}
        onSubmit={(e) => e.preventDefault()}
        portalElement={null}
      />
    </FormProvider>
  );
};
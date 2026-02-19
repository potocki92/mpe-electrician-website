"use client";

import { ReactNode } from "react";
import { createPortal } from "react-dom";
import { UseFormReturn } from "react-hook-form";

import { Form } from "@/components/molecules/form";
import { Step } from "@/components/molecules/step";
import { cn } from "@/lib/utils";

import { ContactFormValues } from "./contactSchema";
import { StepNavigation } from "./steps/StepNavigation";

interface ContactFormLayoutProps {
  form: UseFormReturn<ContactFormValues>;
  stepControls: {
    step: number;
    totalSteps: number;
    nextStep: () => void;
    prevStep: () => void;
    resetSteps?: () => void;
    isLastStep?: boolean;
  };
  renderStep: ReactNode;
  onSubmit: (data: ContactFormValues) => void;
  portalElement: HTMLElement | null;
  children?: React.ReactNode;
  className?: string;
}

export const ContactFormLayout = ({
  form,
  stepControls,
  renderStep,
  onSubmit,
  portalElement,
  children,
  className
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

      <div className={cn("flex flex-col min-h-full", className)}>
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

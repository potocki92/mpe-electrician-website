"use client";

import { ReactNode } from "react";
import { createPortal } from "react-dom";
import { UseFormReturn } from "react-hook-form";

import { Form } from "@/components/layout/form";
import { Step } from "@/components/layout/step";
import { cn } from "@/lib/utils";

import { StepNavigation } from "./steps/step_navigation";
import { ContactFormValues } from "./types";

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
  isBusy?: boolean;
  errorMessage?: string | null;
}

export const ContactFormLayout = ({
  form,
  stepControls,
  renderStep,
  onSubmit,
  portalElement,
  children,
  className,
  isBusy = false,
  errorMessage,
}: ContactFormLayoutProps) => {
  const navigationContent = (
    <div
      className={
        portalElement ? "" : "mt-8 pt-4 border-t border-border/40"
      }
    >
      {errorMessage && (
        <div role="alert" className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200">
          {errorMessage}
        </div>
      )}
      <StepNavigation isBusy={isBusy} />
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
                className="min-h-48"
              >
                <fieldset disabled={isBusy} className="min-w-0">{renderStep}</fieldset>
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

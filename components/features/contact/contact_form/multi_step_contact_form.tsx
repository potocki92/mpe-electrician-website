"use client";
import { contactProgress } from "@/lib/analytics/client/contact-flow";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { useServiceContext } from "@/context/ServiceContext";
import { useContactSubmit, useFormDraft } from "@/hooks/contact";
import { UniversalButton } from "@/components/UniversalButton";
import { CONTACT_STEPS_CONFIG } from "../constants/contact";
import { ContactFormLayout } from "./contact_form_layout";
import { CONTACT_DEFAULT_VALUES, CONTACT_STEPS, ContactFormSchema } from "./contact_schema";
import type { ContactFormValues } from "./types";

interface ContactFormProps {
  contactFormClass?: string;
  renderSuccess?: (reset: () => void) => ReactNode;
}

export const MultiStepContactForm = ({ contactFormClass, renderSuccess }: ContactFormProps) => {
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const navigating = useRef(false);
  const { onFinalSubmit, isSuccess, errorMessage, resetStatus } = useContactSubmit();
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(ContactFormSchema),
    mode: "onTouched",
    shouldUnregister: false,
    defaultValues: CONTACT_DEFAULT_VALUES,
  });
  const { selectedServices } = useServiceContext();
  useFormDraft(form);
  useEffect(() => {
    form.setValue("services", selectedServices, { shouldValidate: false });
  }, [form, selectedServices]);
  const totalSteps = CONTACT_STEPS.length;
  const isLastStep = step === totalSteps - 1;
  const root = useRef<HTMLDivElement>(null);
  const scrollToTop = () => requestAnimationFrame(() => root.current?.scrollIntoView({ block: "start", behavior: "smooth" }));
  const focusError = (index: number) => {
    const fields = CONTACT_STEPS[index].fields as readonly (keyof ContactFormValues)[];
    const first = fields.find(field => form.getFieldState(field).invalid);
    if (index !== step) setStep(index);
    requestAnimationFrame(() => {
      if (first) {
        form.setFocus(first);
        const element = root.current?.querySelector<HTMLElement>('[id="' + first + '"], [data-field-name="' + first + '"]');
        element?.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    });
  };
  const nextStep = async () => {
    if (navigating.current || isSuccess) return;
    contactProgress(step);
    navigating.current = true;
    setBusy(true);
    try {
      form.setValue("services", selectedServices, { shouldValidate: false });
      if (step === 1 && !selectedServices.length && !form.getValues("message")?.trim()) {
        form.setError("message", { message: "Wybierz usługę w pierwszym kroku lub opisz, czego potrzebujesz." });
        focusError(step);
        return;
      }
      const fields = CONTACT_STEPS[step].fields as readonly (keyof ContactFormValues)[];
      if (!await form.trigger(fields)) { focusError(step); return; }
      if (!isLastStep) { contactProgress(step + 1); setStep(step + 1); scrollToTop(); return; }
      if (!await form.trigger()) {
        const firstStep = CONTACT_STEPS.findIndex(item =>
          item.fields.some(field => form.getFieldState(field).invalid));
        focusError(Math.max(0, firstStep));
        return;
      }
      const result = await onFinalSubmit(form.getValues());
      if (result.success) { contactProgress("done"); form.reset(CONTACT_DEFAULT_VALUES); setStep(0); if (!renderSuccess) scrollToTop(); }
    } finally { navigating.current = false; setBusy(false); }
  };
  const prevStep = () => {
    if (!navigating.current && step > 0) { setStep(step - 1); scrollToTop(); }
  };
  const CurrentStep = CONTACT_STEPS_CONFIG[step].component;
  return (
    <div ref={root} className="scroll-mt-24"
      onInputCapture={()=>{if(!isSuccess) contactProgress(step);}}
      onClickCapture={e=>{
        if(!isSuccess && e.target instanceof Element && e.target.closest('button,[role="radio"],[role="checkbox"],[role="option"],input[type="radio"],input[type="checkbox"]')) contactProgress(step);
      }}>
      {isSuccess ? renderSuccess ? renderSuccess(resetStatus) : (
        <div role="status" className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center space-y-4">
          <CheckCircle2 className="mx-auto h-12 w-12 text-green-500" />
          <h3 className="text-xl font-bold">Dziękuję za zgłoszenie!</h3>
          <p className="text-sm text-white/70">Twoje zapytanie zostało zapisane. Skontaktuję się z Tobą, aby ustalić szczegóły i termin.</p>
          <UniversalButton type="button" fullWidth onClick={resetStatus}>Wyślij kolejne zapytanie</UniversalButton>
        </div>
      ) : (
        <ContactFormLayout
          form={form}
          stepControls={{ step, totalSteps, nextStep, prevStep, isLastStep }}
          renderStep={<CurrentStep />}
          onSubmit={() => { void nextStep(); }}
          portalElement={null}
          className={contactFormClass}
          isBusy={busy}
          errorMessage={errorMessage}
        />
      )}
    </div>
  );
};


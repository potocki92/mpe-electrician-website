"use client";
import { Clock, PhoneOff, Send, ShieldCheck } from "lucide-react";
import { memo } from "react";
import { useFormContext } from "react-hook-form";

import { StepButton } from "@/components/atoms/step/Button";
import { CONTACT_STEPS_CONFIG } from "@/constants/contact";
import { useStepContext } from "@/context/StepContext";

export const StepNavigation = memo(() => {
  const { step, totalSteps, nextStep, prevStep } = useStepContext();
  const {
    formState: { isSubmitting, isValid },
  } = useFormContext();

  const isFirstStep = step === 1;
  const isLastStep = step === totalSteps;

  const currentStepConfig = CONTACT_STEPS_CONFIG.find((s) => s.step === step);
  return (
    <div className="mt-8 space-y-6">
      <div className="flex flex-col-reverse sm:flex-row items-stretch gap-4 mt-8">
        {!isFirstStep && (
          <StepButton
            type="button"
            onClick={prevStep}
            className="flex-1 border-white/10 text-white"
          >
            Wstecz
          </StepButton>
        )}

        {!isLastStep ? (
          <StepButton
            type="button"
            onClick={nextStep}
            className="flex-1 bg-yellow-500 text-black hover:bg-yellow-600 transition-colors"
          >
            {currentStepConfig?.ui.nextLabel ?? "Dalej"}
          </StepButton>
        ) : (
          <StepButton
            type="submit"
            isLoading={isSubmitting}
            disabled={isSubmitting || !isValid}
            className="flex-1 bg-yellow-500 text-black disabled:opacity-50"
          >
            <span className="flex items-center justify-center gap-2">
              <Send className="w-4 h-4" />
            </span>
            {currentStepConfig?.ui.submitLabel ?? "Wyślij zgłoszenie"}
          </StepButton>
        )}
      </div>

      {/* 🧠 Trust Bar - Profesjonalne umiejscowienie */}
      <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 pt-2 border-t border-white/5">
        <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-zinc-500 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500/70" />
          <span>Dane bezpieczne</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-zinc-500 font-medium">
          <Clock className="w-3.5 h-3.5 text-yellow-500/70" />
          <span>Odpowiedź w 24h</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-zinc-500 font-medium">
          <PhoneOff className="w-3.5 h-3.5 text-blue-500/70" />
          <span>Bez spamu</span>
        </div>
      </div>
    </div>
  );
});

StepNavigation.displayName = "StepNavigation";

"use client";
import { ChevronLeft, ChevronRight, Send } from "lucide-react";

import { StepButton } from "@/components/atoms/step";
import { cn } from "@/lib/utils";

interface StepNavButtonsProps {
  isFirstStep: boolean;
  isLastStep: boolean;
  isSubmitting: boolean;
  isValid: boolean;
  onPrev: () => void;
  onNext?: () => void;
  labels: {
    next: string;
    submit: string;
  };
}

export const StepNavButtons = ({
  isFirstStep,
  isLastStep,
  isSubmitting,
  isValid,
  onPrev,
  onNext,
  labels,
}: StepNavButtonsProps) => (
  <div className="flex gap-3 items-center">
    {!isFirstStep && (
      <StepButton
        type="button"
        variant="outline"
        onClick={onPrev}
        className="h-11 px-4 border-zinc-800 bg-transparent text-zinc-400 hover:text-white shrink-0"
      >
        <ChevronLeft className="w-5 h-5" />
      </StepButton>
    )}

    <StepButton
      type={isLastStep ? "submit" : "button"}
      onClick={isLastStep ? undefined : onNext}
      isLoading={isSubmitting}
      disabled={isSubmitting || (isLastStep && !isValid)}
      className={cn(
        "flex-1 h-11 text-sm font-medium transition-all active:scale-[0.98]",
        "bg-yellow-500 text-zinc-950 hover:bg-zinc-200 shadow-sm",
        isLastStep && "bg-yellow-500 hover:bg-yellow-600 text-black",
      )}
    >
      <div className="flex items-center justify-center gap-2">
        <span>{isLastStep ? labels.submit : labels.next}</span>
        {isLastStep ? (
          <Send className="w-4 h-4" />
        ) : (
          <ChevronRight className="w-4 h-4" />
        )}
      </div>
    </StepButton>
  </div>
);

"use client";
import { Send } from "lucide-react";
import { ComponentProps } from "react";

import { Button } from "@/components/ui/button";

interface SubmitButtonProps extends ComponentProps<typeof Button> {
  isSubmitting: boolean;
  label?: string;
  submittingLabel?: string;
}

export const SubmitButton = ({
  isSubmitting,
  label = "Wyślij",
  submittingLabel = "Przetwarzanie...",
  className,
  ...props
}: SubmitButtonProps) => {
  return (
    <Button
      type="submit"
      disabled={isSubmitting}
      className={`cursor-pointer w-full bg-yellow-500 text-black hover:bg-yellow-400 font-black uppercase text-xs py-7 rounded-xl shadow-[0_10px_30px_rgba(234,179,8,0.2)] transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {isSubmitting ? (
        <span className="flex items-center justify-center gap-2">
          <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></span>
          {submittingLabel}
        </span>
      ) : (
        <span className="flex items-center justify-center">
          <Send className="w-5 h-5 mr-2" />
          {label}
        </span>
      )}
    </Button>
  );
};
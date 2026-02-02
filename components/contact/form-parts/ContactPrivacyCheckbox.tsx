"use client";
import { UseFormRegister, FieldErrors } from "react-hook-form";
import { ContactFormData } from "@/types/types";

interface PrivacyProps {
  register: UseFormRegister<ContactFormData>;
  errors: FieldErrors<ContactFormData>;
}

export const ContactPrivacyCheckbox = ({ register, errors }: PrivacyProps) => {
  return (
    <div className="space-y-2 mt-6">
      <div className="flex items-start gap-3 group cursor-pointer">
        <div className="relative flex items-center h-5">
          <input
            id="privacy"
            type="checkbox"
            {...register("privacyPolicy")}
            className="w-4 h-4 rounded border-white/10 bg-white/5 text-yellow-500 focus:ring-yellow-500/20 focus:ring-offset-0 cursor-pointer transition-colors"
          />
        </div>
        <label
          htmlFor="privacy"
          className="text-xs text-muted-foreground leading-tight cursor-pointer select-none"
        >
          Wyrażam zgodę na przetwarzanie moich danych osobowych zgodnie z
          polityką prywatności w celu obsługi zapytania ofertowego.{" "}
          <span className="text-primary/80">*</span>
        </label>
      </div>
      {errors.privacyPolicy && (
        <p className="text-[10px] text-red-500 font-medium ml-7 animate-in fade-in slide-in-from-top-1">
          {errors.privacyPolicy.message as string}
        </p>
      )}
    </div>
  );
};

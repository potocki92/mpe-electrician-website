import { UseFormRegister } from "react-hook-form";
import { ContactFormData } from "@/types/types";
import { ContactCheckbox } from "@/components/contact/atoms/form/ContactCheckbox";

interface PrivacyProps {
  register: UseFormRegister<ContactFormData>;
}

export const ContactPrivacyCheckbox = ({ register }: PrivacyProps) => {
  return (
    <div className="space-y-2 mt-6">
      <div className="flex items-start gap-3 group">
        <div className="relative flex items-center h-5">
          <ContactCheckbox id="privacy" {...register("privacyPolicy")} />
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
    </div>
  );
};

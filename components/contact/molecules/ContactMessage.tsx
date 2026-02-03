import { ContactInputLabel } from "../atoms/ContactIInputLabel";
import { ContactTextarea } from "../atoms/ContactTextarea";
import { ContactRegisteFormProps } from "@/types/types";
import { ContactInputError } from "../atoms/ContactInputError";

interface ContactMessageProps extends ContactRegisteFormProps {
  error?: any;
}

export const ContactMessage = ({ register, error }: ContactMessageProps) => {
  return (
    <div className="w-full">
      <ContactInputLabel>Wiadomość</ContactInputLabel>
      <ContactTextarea
        {...register("message")}
        placeholder="Opisz dodatkowe szczegóły zlecenia..."
      />
      {error && <ContactInputError inputError={error} />}
    </div>
  );
};

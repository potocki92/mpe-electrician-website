import { ContactInputError, ContactInputLabel, ContactTextarea } from "@/components/contact/atoms/form";
import { ContactRegisterFormProps } from "@/types/types";

interface ContactMessageProps extends ContactRegisterFormProps {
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

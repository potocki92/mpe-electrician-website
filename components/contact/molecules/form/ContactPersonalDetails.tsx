import { ContactRegisterFormProps } from "@/types/types";
import { PERSONAL_FIELDS } from "@/constants/contact";
import { ContactFormField } from "@/components/contact/molecules/form";

export const ContactPersonalDetails = ({
  register,
  errors,
}: ContactRegisterFormProps) => {
  return (
    <div className="space-y-6">
      {PERSONAL_FIELDS.map((field) => (
        <ContactFormField
          key={field.id}
          label={field.label}
          placeholder={field.placeholder}
          registration={register(field.id as any)}
          error={(errors as any)?.[field.id]}
        />
      ))}
    </div>
  );
};

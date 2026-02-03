import { ContactRegisteFormProps } from "@/types/types";
import { ContactFormField } from "../molecules/ContactFormField";

export const ContactPersonalDetails = ({
  register,
  errors,
}: ContactRegisteFormProps) => {
  return (
    <div className="space-y-6">
      <ContactFormField
        label="Imię i nazwisko"
        placeholder="Podaj imię i nazwisko"
        registration={register("name")}
        error={errors?.name}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ContactFormField
          label="Telefon"
          placeholder="+48 123 456 789"
          registration={register("phone")}
          error={errors?.phone}
        />
        <ContactFormField
          label="Email"
          placeholder="jan@example.com"
          registration={register("email")}
          error={errors?.email}
        />
      </div>
    </div>
  );
};

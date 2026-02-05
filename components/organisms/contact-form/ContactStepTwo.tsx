import { Controller, useFormContext } from "react-hook-form";
import { ContactSectionTitle } from "@/components/contact/atoms/ui";
import { ContactFormData } from "@/types/types";
import { Form } from "@/components/molecules/form";

const ContactStepTwo = () => {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ContactFormData>();
  return (
    <Form.Fieldset legend="Szczegóły zgłoszenia i załączniki">
      <ContactSectionTitle>Opisz szczegóły</ContactSectionTitle>

      <Form.TextareaField
        label="Wiadomość"
        placeholder="Opisz dodatkowe szczegóły zlecenia..."
        registration={register("message")}
        error={errors.message}
      />

      <div className="mt-6">
        <Controller
          control={control}
          name="file"
          render={({ field }) => (
            <Form.FileField
              label="Załącznik (Zdjęcie lub PDF)"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </div>
    </Form.Fieldset>
  );
};
export default ContactStepTwo;

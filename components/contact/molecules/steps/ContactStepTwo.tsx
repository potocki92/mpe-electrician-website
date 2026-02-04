import { Controller, useFormContext } from "react-hook-form";
import { ContactSectionTitle } from "@/components/contact/atoms/ui";
import { ContactFieldset } from "@/components/contact/atoms/form";
import { ContactFormData } from "@/types/types";
import { ContactMessage } from "@/components/contact/molecules/form";
import { ContactFileUpload } from "@/components/contact/molecules/form";

const ContactStepTwo = () => {
  const { register, control } = useFormContext<ContactFormData>();
  return (
    <ContactFieldset legend="Szczegóły zgłoszenia i załączniki">
      <ContactSectionTitle>Opisz szczegóły</ContactSectionTitle>

      <ContactMessage register={register} />

      <div className="mt-6">
        <Controller
          control={control}
          name="file"
          render={({ field }) => (
            <ContactFileUpload value={field.value} onChange={field.onChange} />
          )}
        />
      </div>
    </ContactFieldset>
  );
};
export default ContactStepTwo;

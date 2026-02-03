import { Controller, useFormContext } from "react-hook-form";
import { ContactFileUpload, ContactMessage } from "@/components/contact";
import { ContactSectionTitle } from "../atoms/ContactSectionTitle";
import { ContactFieldset } from "../atoms/ContactFieldset";
import { ContactFormData } from "@/types/types";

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

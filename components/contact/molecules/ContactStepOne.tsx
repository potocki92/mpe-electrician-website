import { Controller, useFormContext } from "react-hook-form";
import { ContactCalendar, ContactServiceSelect } from "@/components/contact";
import { ContactSectionTitle } from "../atoms/ContactSectionTitle";
import { ContactFieldset } from "../atoms/ContactFieldset";
import { ContactFormData } from "@/types/types";

const ContactStepOne = () => {
  const { control } = useFormContext<ContactFormData>();
  return (
    <ContactFieldset legend="Wybór usług i preferowanej daty">
      <ContactSectionTitle>W czym możemy pomóc?</ContactSectionTitle>

      <Controller
        control={control}
        name="serviceType"
        render={({ field }) => (
          <ContactServiceSelect value={field.value} onChange={field.onChange} />
        )}
      />

      <div className="mt-8">
        <Controller
          control={control}
          name="preferredDate"
          render={({ field }) => (
            <ContactCalendar value={field.value} onChange={field.onChange} />
          )}
        />
      </div>
    </ContactFieldset>
  );
};
export default ContactStepOne;

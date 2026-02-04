import { Controller, useFormContext } from "react-hook-form";
import { ContactSectionTitle } from "@/components/contact/atoms/ui";
import { ContactFieldset } from "@/components/contact/atoms/form";
import { ContactFormData } from "@/types/types";
import { ContactServiceSelect } from "@/components/contact/organisms/service";
import { ContactCalendar } from "@/components/contact/molecules/navigation";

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

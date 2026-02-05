import { Controller, useFormContext } from "react-hook-form";
import { ContactSectionTitle } from "@/components/contact/atoms/ui";
import { ContactFieldset } from "@/components/contact/atoms/form";
import { ContactFormData } from "@/types/types";
import { ContactCalendar } from "@/components/contact/molecules/navigation";
import { ServiceSelect } from "@/components/organisms/ServiceSelect";


const ContactStepOne = () => {
  const { control } = useFormContext<ContactFormData>();
  return (
    <ContactFieldset legend="Wybór usług i preferowanej daty">
      <ContactSectionTitle>W czym możemy pomóc?</ContactSectionTitle>


      <Controller
        control={control}
        name="serviceType"
        render={({ field }) => (
          <ServiceSelect value={field.value} onChange={field.onChange} />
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

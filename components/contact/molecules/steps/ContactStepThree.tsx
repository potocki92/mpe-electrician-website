import { ContactSectionTitle } from "@/components/contact/atoms/ui";
import { ContactFieldset } from "@/components/contact/atoms/form";
import { useFormContext } from "react-hook-form";
import { ContactFormData } from "@/types/types";
import { ContactPersonalDetails, ContactPrivacyCheckbox } from "@/components/contact/molecules/form/";

const ContactStepThree = () => {
  const { register } = useFormContext<ContactFormData>();
  return (
    <ContactFieldset legend="Dane kontaktowe i zgody">
      <ContactSectionTitle>Dane kontaktowe</ContactSectionTitle>

      <ContactPersonalDetails register={register} />
      <ContactPrivacyCheckbox register={register} />
    </ContactFieldset>
  );
};

export default ContactStepThree;

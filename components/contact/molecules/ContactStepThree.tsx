import { ContactPersonalDetails } from "@/components/contact";
import { ContactPrivacyCheckbox } from "../form-parts/ContactPrivacyCheckbox";
import { ContactSectionTitle } from "../atoms/ContactSectionTitle";
import { ContactFieldset } from "../atoms/ContactFieldset";
import { useFormContext } from "react-hook-form";
import { ContactFormData } from "@/types/types";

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

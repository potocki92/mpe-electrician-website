import { ContactSectionTitle } from "@/components/contact/atoms/ui";
import { useFormContext } from "react-hook-form";
import { ContactFormData } from "@/types/types";
import { FormCheckboxField } from "@/components/molecules/form/FormCheckboxField.tsx";
import { ContactPersonalDetails } from "./ContactPersonalDetails";
import { Form } from "@/components/molecules/form";

const ContactStepThree = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<ContactFormData>();
  return (
    <Form.Fieldset legend="Dane kontaktowe i zgody">
      <ContactSectionTitle>Dane kontaktowe</ContactSectionTitle>

      <ContactPersonalDetails
        register={register}
        errors={errors}
      />
      <FormCheckboxField
        id="privacy"
        className="mt-6"
        registration={register("privacyPolicy")}
        error={errors.privacyPolicy}
        label={
          <>
            Wyrażam zgodę na przetwarzanie moich danych osobowych zgodnie z
            polityką prywatności w celu obsługi zapytania ofertowego.{" "}
            <span className="text-primary/80">*</span>
          </>
        }
      />
    </Form.Fieldset>
  );
};

export default ContactStepThree;

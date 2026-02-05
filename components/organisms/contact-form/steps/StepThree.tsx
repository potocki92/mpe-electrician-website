import { useFormContext } from "react-hook-form";
import { ContactFormData } from "@/types/types";
import { FormCheckboxField } from "@/components/molecules/form/FormCheckboxField.tsx";
import { ContactPersonalDetails } from "../ContactPersonalDetails";
import { Form } from "@/components/molecules/form";
import { Step } from "@/components/molecules/step";
import { STEP_CONTENT } from "@/constants/steps";
import { PERSONAL_FIELDS } from "@/constants/contact";

const { TITLE, LEGEND, PRIVACY } = STEP_CONTENT.STEP_THREE;
const ContactStepThree = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<ContactFormData>();
  return (
    <Form.Fieldset legend={LEGEND}>
      <Step.Title>{TITLE}</Step.Title>

      <Form.Grid fields={PERSONAL_FIELDS} register={register} errors={errors} />
      <Form.CheckboxField
        id="privacy"
        className="mt-6"
        registration={register("privacyPolicy")}
        error={errors.privacyPolicy}
        label={
          <>
            {PRIVACY}
            <span className="text-primary/80">*</span>
          </>
        }
      />
    </Form.Fieldset>
  );
};

export default ContactStepThree;

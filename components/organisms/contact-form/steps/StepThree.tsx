import { useFormContext } from "react-hook-form";
import { ContactFormData } from "@/types/types";
import { Form } from "@/components/molecules/form";
import { STEP_CONTENT } from "@/constants/steps";
import { Fieldset } from "@/components/atoms/form/Fieldset";

const { TITLE, LEGEND, DESCRIPTION, FIELDS } = STEP_CONTENT.STEP_THREE;
const ContactStepThree = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<ContactFormData>();
  return (
    <Fieldset legend={LEGEND}>
      <Form.Header title={TITLE} description={DESCRIPTION}></Form.Header>
      <Form.Body>
        {FIELDS.map((field) => {
          const { name, ...restOfFields } = field;
          return (
            <Form.Field
              key={field.id}
              {...restOfFields}
              registration={register(name as keyof ContactFormData)}
            />
          );
        })}
      </Form.Body>
      {/* <Step.Title>{TITLE}</Step.Title>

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
      /> */}
    </Fieldset>
  );
};

export default ContactStepThree;

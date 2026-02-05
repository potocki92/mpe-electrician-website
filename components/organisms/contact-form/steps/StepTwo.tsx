import { Controller, useFormContext } from "react-hook-form";
import { ContactFormData } from "@/types/types";
import { Form } from "@/components/molecules/form";
import { Step } from "@/components/molecules/step";
import { STEP_CONTENT } from "@/constants/steps";
const { FIELDS, TITLE, LEGEND } = STEP_CONTENT.STEP_TWO;
const ContactStepTwo = () => {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ContactFormData>();

  return (
    <Form.Fieldset legend={LEGEND}>
      <Step.Title>{TITLE}</Step.Title>

      <Form.TextareaField
        label={FIELDS.MESSAGE.LABEL}
        placeholder={FIELDS.MESSAGE.PLACEHOLDER}
        registration={register("message")}
        error={errors.message}
      />

      <Form.FieldWrapper>
        <Controller
          control={control}
          name="file"
          render={({ field }) => (
            <Form.FileField
              label={FIELDS.FILE.LABEL}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </Form.FieldWrapper>
    </Form.Fieldset>
  );
};
export default ContactStepTwo;

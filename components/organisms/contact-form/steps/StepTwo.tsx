import { useFormContext } from "react-hook-form";
import { ContactFormData } from "@/types/types";
import { Form } from "@/components/molecules/form";
import { STEP_CONTENT } from "@/constants/steps";
import { Fieldset } from "@/components/atoms/form/Fieldset";
const { FIELDS, TITLE, DESCRIPTION, LEGEND } = STEP_CONTENT.STEP_TWO;
const ContactStepTwo = () => {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ContactFormData>();

  return (
    <Fieldset legend={LEGEND}>
      <Form.Header title={TITLE} description={DESCRIPTION}></Form.Header>
      <Form.Body>
        {FIELDS.map((field) => {
          const { name, ...restOfField } = field;
          return (
            <Form.Field
              key={field.id}
              {...restOfField}
              registration={register(name as keyof ContactFormData)}
            />
          );
        })}
      </Form.Body>
    </Fieldset>
  );
};
export default ContactStepTwo;

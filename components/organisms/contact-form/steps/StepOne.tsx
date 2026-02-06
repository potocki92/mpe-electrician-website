import { Controller, useFormContext } from "react-hook-form";
import { ContactFormData } from "@/types/types";
import { Form } from "@/components/molecules/form";
import { STEP_CONTENT } from "@/constants/steps";
import { Fieldset } from "@/components/atoms/form/Fieldset";
import { ServiceSelect } from "../../ServiceSelect";

const { TITLE, DESCRIPTION, LEGEND, FIELDS } = STEP_CONTENT.STEP_ONE;
const ContactStepOne = () => {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<ContactFormData>();
  const servicesConfig = FIELDS.find((f) => f.name === "services");
  return (
    <Fieldset legend={LEGEND}>
      <Form.Header title={TITLE} description={DESCRIPTION}></Form.Header>
      <Form.Body>
        {FIELDS.filter((f) => f.name !== "services").map((field) => {
          const { name, ...restOfField } = field;
          return (
            <Form.Field
              key={field.id}
              {...restOfField}
              registration={register(name as keyof ContactFormData)}
            />
          );
        })}
        <Controller
          control={control}
          name="services"
          render={({ field }) => (
            <ServiceSelect
              value={field.value}
              onChange={field.onChange}
              label={servicesConfig?.label}
              placeholder={servicesConfig?.placeholder}
            />
          )}
        />
      </Form.Body>
    </Fieldset>
  );
};
export default ContactStepOne;

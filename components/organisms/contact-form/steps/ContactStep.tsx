import { Controller, FieldError, useFormContext } from "react-hook-form";
import { ContactFormData, RawStepConfig } from "@/types/types";
import { Form } from "@/components/molecules/form";
import { Fieldset } from "@/components/atoms/form/Fieldset";
import { ServiceSelect } from "../../ServiceSelect";
import { ErrorMessage } from "@/components/atoms/form/ErrorMessage";

interface ContactStepProps {
  config: RawStepConfig;
}

export const ContactStep = ({ config }: ContactStepProps) => {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ContactFormData>();

  return (
    <Fieldset legend={config.legend}>
      <Form.Header title={config.title} description={config.description} />
      <Form.Body>
        {config.fields.map((field) => {
          const fieldError = errors[field.name as keyof ContactFormData] as
            | FieldError
            | undefined;
          if (field.type === "custom-service-select") {
            return (
              <Controller
                key={field.id}
                control={control}
                name={field.name}
                render={({ field: { onChange, value } }) => (
                  <ServiceSelect
                    value={value}
                    onChange={onChange}
                    label={field.label}
                    placeholder={field.placeholder}
                  />
                )}
              />
            );
          }

          const { type, id, ...restOfField } = field;
          return (
            <Form.Field
              key={id}
              type={type}
              {...restOfField}
              registration={register(field.name)}
              error={fieldError}
            />
          );
        })}
      </Form.Body>
    </Fieldset>
  );
};

"use client";

import { Fieldset } from "@/components/atoms/form/Fieldset";
import { Form } from "@/components/molecules/form";
import { FormFieldProps, RawStepConfig } from "@/types/types";

interface ContactStepProps {
  config: RawStepConfig;
}

export const ContactStep = ({ config }: ContactStepProps) => {
  return (
    <Fieldset legend={config.legend}>
      <Form.Header title={config.title} description={config.description} />
      <Form.Body>
        {config.fields.map((field) => (
          <Form.Field
            key={field.id}
            {...(field as unknown as FormFieldProps)}
          />
        ))}
      </Form.Body>
    </Fieldset>
  );
};

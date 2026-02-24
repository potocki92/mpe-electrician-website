"use client";
import { FieldErrors, UseFormRegister } from "react-hook-form";

import { Form } from "@/components/layout/form";
import { FormFieldset } from "@/components/layout/form/ui/layout";
import { FormFieldConfig } from "@/types/form-fields";
import { ContactFormData } from "@/types/types";

export interface ContactStepProps {
  legend?: string;
  title?: string;
  description?: string;
  fields: readonly FormFieldConfig[];
  register: UseFormRegister<ContactFormData>;
  errors?: FieldErrors<ContactFormData>;
}

export const ContactStep = ({
  legend,
  title,
  description,
  fields,
  register,
  errors,
}: ContactStepProps) => {
  return (
    <FormFieldset legend={legend}>
      <Form.Header title={title} description={description} />
      <Form.Body>
        {fields.map((field) => (
          <Form.Field
            key={field.id}
            field={field}
            register={register}
            errors={errors}
          />
        ))}
      </Form.Body>
    </FormFieldset>
  );
};

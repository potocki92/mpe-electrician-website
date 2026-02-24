/** views/form_header.tsx - module in form layout architecture. */
"use client";
import { FieldDescription, FieldTitle } from "@/components/layout/form/ui/layout";

type FormHeaderProps = {
  title?: string;
  description?: string;
};
export const FormHeader = ({ title, description }: FormHeaderProps) => {
  return (
    <div className="flex flex-col gap-2">
      <FieldTitle>{title}</FieldTitle>
      <FieldDescription>{description}</FieldDescription>
    </div>
  );
};

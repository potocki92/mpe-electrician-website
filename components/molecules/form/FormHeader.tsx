"use client";
import { FieldDescription, FieldTitle } from "@/components/atoms/form/layout";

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

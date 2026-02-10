"use client";
import { Description } from "@/components/atoms/form/Description";
import { Title } from "@/components/atoms/form/Title";

type FormHeaderProps = {
  title: string;
  description: string;
};
export const FormHeader = ({ title, description }: FormHeaderProps) => {
  return (
    <div className="flex flex-col gap-2">
      <Title>{title}</Title>
      <Description>{description}</Description>
    </div>
  );
};

"use client";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Form } from "@/components/molecules/form";
import { FilePreview } from "./FilePreview";

interface FormFileFieldProps {
  label: string;
  value: File | null;
  onChange: (file: File | null) => void;
  className?: string;
}

export const FormFileField = ({
  label,
  value,
  onChange,
  className,
}: FormFileFieldProps) => {
  const [preview, setPreview] = useState<string | null>(null);
  const isPdf = value?.type === "application/pdf";

  useEffect(() => {
    if (!value || isPdf) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(value);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [value, isPdf]);

  return (
    <div className={cn("space-y-2 w-full", className)}>
      <Form.FileUploadLabel>{label}</Form.FileUploadLabel>

      {!value ? (
        <Form.FileUploadDropzone onFileSelect={onChange} />
      ) : (
        <FilePreview
          fileName={value.name}
          fileSize={value.size}
          isPdf={isPdf}
          previewUrl={preview}
          onRemove={() => onChange(null)}
        />
      )}
    </div>
  );
};

"use client";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { FilePreview } from "./FilePreview";
import { FileUploadDropzone } from "@/components/atoms/form/FileUploadDropzone";
import { Control, Controller } from "react-hook-form";
import { Microcopy } from "@/components/atoms/form/Microcopy";

interface FormFileFieldProps {
  name: string;
  control: Control<any>;
  label?: string;
  className?: string;
}

export const FormFileField = ({
  name,
  control,
  className,
}: FormFileFieldProps) => {
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { value, onChange } }) => {
        const file = value as File | null;
        const isPdf = file?.type === "application/pdf";

        useEffect(() => {
          if (!file || isPdf) {
            setPreview(null);
            return;
          }
          const url = URL.createObjectURL(file);
          setPreview(url);
          return () => URL.revokeObjectURL(url);
        }, [file, isPdf]);

        return (
          <div className={cn("space-y-2 w-full", className)}>
            {!file ? (
              <FileUploadDropzone onFileSelect={onChange} />
            ) : (
              <FilePreview
                fileName={file.name}
                fileSize={file.size}
                isPdf={isPdf}
                previewUrl={preview}
                onRemove={() => onChange(null)}
              />
            )}
          </div>
        );
      }}
    />
  );
};

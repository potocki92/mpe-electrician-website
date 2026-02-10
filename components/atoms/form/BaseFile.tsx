"use client";
import { FileUploadDropzone } from "@/components/atoms/form/FileUploadDropzone";
import { FilePreview } from "@/components/molecules/form/FilePreview";

interface BaseFileProps {
  value: File | null;
  onChange: (file: File | null) => void;
}

export const BaseFile = ({ value, onChange }: BaseFileProps) => {
  const isPdf = value?.type === "application/pdf";

  const previewUrl =
    value && !isPdf ? URL.createObjectURL(value) : null;
  if (!value) {
    return <FileUploadDropzone onFileSelect={onChange} />;
  }

  return (
    <FilePreview
      fileName={value.name}
      fileSize={value.size}
      isPdf={isPdf}
      previewUrl={previewUrl}
      onRemove={() => onChange(null)}
    />
  );
};

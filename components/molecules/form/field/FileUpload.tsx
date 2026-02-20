"use client";
import { FilePreview } from "../FilePreview";

import { FileUploadDropzone } from "./FileUploadDropzone";
interface FileUploadProps {
  value: File | null;
  onChange: (file: File | null) => void;
}

export const FileUpload = ({ value, onChange }: FileUploadProps) => {
  console.log(value);

  const isPdf = value?.type === "application/pdf";
  const previewUrl = value && !isPdf ? URL.createObjectURL(value) : null;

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

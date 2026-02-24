/** subcomponents/field/file_upload.tsx - module in form layout architecture. */
"use client";
import { FilePreview } from "../file_preview";

import { FileUploadDropzone } from "./file_upload_dropzone";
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

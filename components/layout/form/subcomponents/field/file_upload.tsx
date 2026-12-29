/** subcomponents/field/file_upload.tsx - module in form layout architecture. */
"use client";
import { useEffect, useState } from "react";
import { FilePreview } from "../file_preview";

import { FileUploadDropzone } from "./file_upload_dropzone";
interface FileUploadProps {
  value: File | null;
  onChange: (file: File | null) => void;
}

export const FileUpload = ({ value, onChange }: FileUploadProps) => {
  const isPdf = value?.type === "application/pdf";
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!value || isPdf) { setPreviewUrl(null); return; }
    const url = URL.createObjectURL(value);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [value, isPdf]);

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

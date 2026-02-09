"use client";

import { useState, useEffect } from "react";
import { FileUploadDropzone } from "@/components/atoms/form/FileUploadDropzone";
import { FilePreview } from "@/components/molecules/form/FilePreview";
interface BaseFileProps {
  value: File | null;
  onChange: (file: File | null) => void;
}

export const BaseFile = ({ value, onChange }: BaseFileProps) => {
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

  if (!value) {
    return <FileUploadDropzone onFileSelect={onChange} />;
  }

  return (
    <FilePreview
      fileName={value.name}
      fileSize={value.size}
      isPdf={isPdf}
      previewUrl={preview}
      onRemove={() => onChange(null)}
    />
  );
};
"use client";
import { useState, useEffect } from "react";
import { FileUploadProps } from "@/types/types";
import { ContactFileUploadLabel } from "../atoms/ContactFileUploadLabel";
import { ContactFileUploadDropzone } from "../atoms/ContactFileUploadDropzone";
import { ContactFilePreview } from "../molecules/ContactFilePreview";

export const ContactFileUpload = ({ value, onChange }: FileUploadProps) => {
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
    <div className="space-y-2">
      <ContactFileUploadLabel>
        Załącznik (Zdjęcie lub PDF)
      </ContactFileUploadLabel>

      {!value ? (
        <ContactFileUploadDropzone onFileSelect={onChange} />
      ) : (
        <ContactFilePreview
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

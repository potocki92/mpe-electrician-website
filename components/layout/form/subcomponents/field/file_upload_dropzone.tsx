/** subcomponents/field/file_upload_dropzone.tsx - module in form layout architecture. */
"use client";
import {
  BaseFileDropzone,
  FileHiddenInput,
  FileHint,
  FileUploadIcon,
} from "@/components/layout/form/ui/file";

interface FileUploadDropzoneProps {
  onFileSelect: (file: File | null) => void;
}

export const FileUploadDropzone = ({
  onFileSelect,
}: FileUploadDropzoneProps) => {
  const inputId = "file-input";

  return (
    <BaseFileDropzone onClick={() => document.getElementById(inputId)?.click()}>
      <FileHiddenInput
        id={inputId}
        accept="image/*,.pdf"
        onChange={onFileSelect}
      />
      <FileUploadIcon />
      <FileHint text="Dodaj projekt w PDF lub zdjęcie instalacji (max 5MB)" />
    </BaseFileDropzone>
  );
};

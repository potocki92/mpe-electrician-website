/** subcomponents/field/file_upload_dropzone.tsx - module in form layout architecture. */
"use client";
import { useId } from "react";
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
  const inputId = useId();

  return (
    <>
      <FileHiddenInput
        id={inputId}
        accept="image/jpeg,image/png,image/webp,application/pdf,.jpg,.jpeg,.png,.webp,.pdf"
        onChange={onFileSelect}
      />
      <BaseFileDropzone htmlFor={inputId}>
        <FileUploadIcon />
        <FileHint text="Dodaj projekt w PDF lub zdjęcie instalacji (maks. 4 MB)" />
      </BaseFileDropzone>
    </>
  );
};

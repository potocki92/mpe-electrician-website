"use client";
interface FileHiddenInputProps {
  id: string;
  accept?: string;
  onChange: (file: File | null) => void;
}

export const FileHiddenInput = ({
  id,
  accept,
  onChange,
}: FileHiddenInputProps) => {
  return (
    <input
      id={id}
      type="file"
      hidden
      accept={accept}
      onChange={(e) => onChange(e.target.files?.[0] || null)}
    />
  );
};

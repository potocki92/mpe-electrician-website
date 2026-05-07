/** ui/file/file_hidden_input.tsx - module in form layout architecture. */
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
      accept={accept}
      onChange={(e) => {
        onChange(e.target.files?.[0] || null);
        e.target.value = "";
      }}
      className="sr-only"
      tabIndex={-1}
      aria-hidden="true"
    />
  );
};

/** ui/file/base_file_dropzone.tsx - module in form layout architecture. */
"use client";
import { ReactNode } from "react";

interface BaseFileDropzoneProps {
  htmlFor: string;
  children: ReactNode;
}

export const BaseFileDropzone = ({
  htmlFor,
  children,
}: BaseFileDropzoneProps) => {
  return (
    <label
      htmlFor={htmlFor}
      data-vaul-no-drag
      className="block border-2 border-dashed border-white/10 rounded-xl p-8 text-center cursor-pointer hover:border-yellow-500/50 hover:bg-yellow-500/5 transition-all touch-manipulation"
    >
      {children}
    </label>
  );
};

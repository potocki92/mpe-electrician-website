/** ui/file/file_info_size.tsx - module in form layout architecture. */
"use client";
interface FileInfoSizeProps {
  size: number;
}

export const FileInfoSize = ({ size }: FileInfoSizeProps) => (
  <p className="text-[10px] text-white/40 uppercase">
    {(size / 1024 / 1024).toFixed(2)} MB
  </p>
);

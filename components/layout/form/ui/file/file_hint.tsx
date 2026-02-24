/** ui/file/file_hint.tsx - module in form layout architecture. */
"use client";
interface FileHintProps {
  text: string;
}

export const FileHint = ({ text }: FileHintProps) => {
  return <p className="text-xs text-white/40">{text}</p>;
};

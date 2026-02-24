/** ui/file/file_remove_button.tsx - module in form layout architecture. */
"use client";
import { X } from "lucide-react";

interface FileRemoveButtonProps {
  onClick: () => void;
}

export const FileRemoveButton = ({ onClick }: FileRemoveButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    className="p-2 hover:bg-white/10 rounded-full transition-colors group"
  >
    <X className="w-4 h-4 text-white/40 group-hover:text-white" />
  </button>
);

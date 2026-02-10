"use client";
import { X, FileText } from "lucide-react";

interface FilePreviewProps {
  fileName: string;
  fileSize: number;
  isPdf: boolean;
  previewUrl: string | null;
  onRemove: () => void;
}

export const FilePreview = ({
  fileName,
  fileSize,
  isPdf,
  previewUrl,
  onRemove,
}: FilePreviewProps) => {
  return (
    <div className="relative bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-4 animate-in zoom-in-95 duration-200">
      {isPdf ? (
        <div className="bg-red-500/20 p-3 rounded-lg">
          <FileText className="text-red-500" />
        </div>
      ) : (
        <img
          src={previewUrl!}
          className="w-12 h-12 object-cover rounded-md"
          alt="Preview"
        />
      )}

      <div className="flex-1 min-w-0">
        <p className="text-sm text-white font-medium truncate">{fileName}</p>
        <p className="text-[10px] text-white/40 uppercase">
          {(fileSize / 1024 / 1024).toFixed(2)} MB
        </p>
      </div>

      <button
        type="button"
        onClick={onRemove}
        className="p-2 hover:bg-white/10 rounded-full transition-colors group"
      >
        <X className="w-4 h-4 text-white/40 group-hover:text-white" />
      </button>
    </div>
  );
};

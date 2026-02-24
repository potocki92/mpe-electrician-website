/** subcomponents/file_preview.tsx - module in form layout architecture. */
"use client";

import {
  FileInfoName,
  FileInfoSize,
  FilePreviewImage,
  FilePreviewPdfIcon,
  FileRemoveButton,
} from "@/components/layout/form/ui/file";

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
}: FilePreviewProps) => (
  <div className="relative bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-4 animate-in zoom-in-95 duration-200">
    {isPdf ? (
      <FilePreviewPdfIcon />
    ) : (
      previewUrl && <FilePreviewImage src={previewUrl} />
    )}
    <div className="flex-1 min-w-0">
      <FileInfoName name={fileName} />
      <FileInfoSize size={fileSize} />
    </div>
    <FileRemoveButton onClick={onRemove} />
  </div>
);

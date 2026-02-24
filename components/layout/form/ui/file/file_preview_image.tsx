/** ui/file/file_preview_image.tsx - module in form layout architecture. */
"use client";

import Image from "next/image";

interface FilePreviewImageProps {
  src: string;
  alt?: string;
}

export const FilePreviewImage = ({ src, alt = "Preview" }: FilePreviewImageProps) => (
  <Image
    src={src}
    className="w-12 h-12 object-cover rounded-md"
    alt={alt}
    width={48}
    height={48}
  />
);

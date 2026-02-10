"use client";
interface FileInfoNameProps {
  name: string;
}

export const FileInfoName = ({ name }: FileInfoNameProps) => (
  <p className="text-sm text-white font-medium truncate">{name}</p>
);

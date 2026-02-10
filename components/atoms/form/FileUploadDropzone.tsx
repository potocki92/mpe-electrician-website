"use client";
import { Upload } from "lucide-react";

interface DropzoneProps {
  onFileSelect: (file: File | null) => void;
}

export const FileUploadDropzone = ({ onFileSelect }: DropzoneProps) => {
  return (
    <div
      onClick={() => document.getElementById("file-input")?.click()}
      className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center cursor-pointer hover:border-yellow-500/50 hover:bg-yellow-500/5 transition-all"
    >
      <input
        id="file-input"
        type="file"
        hidden
        accept="image/*,.pdf"
        onChange={(e) => onFileSelect(e.target.files?.[0] || null)}
      />
      <Upload className="w-8 h-8 text-white/20 mx-auto mb-2" />
      <p className="text-xs text-white/40">
        Dodaj projekt w PDF lub zdjęcie instalacji (max 5MB)
      </p>
    </div>
  );
};

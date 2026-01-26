"use client";
import { useState, useEffect } from "react";
import { Upload, X, FileText } from "lucide-react";
import { FileUploadProps } from "@/types/types";

export function ContactFileUpload({ value, onChange }: FileUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const isPdf = value?.type === "application/pdf";

  useEffect(() => {
    if (!value || isPdf) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(value);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [value, isPdf]);

  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-white/70">
        Załącznik (Zdjęcie lub PDF)
      </label>

      {!value ? (
        <div
          onClick={() => document.getElementById("file-input")?.click()}
          className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center cursor-pointer hover:border-yellow-500/50 hover:bg-yellow-500/5 transition-all"
        >
          <input
            id="file-input"
            type="file"
            hidden
            accept="image/*,.pdf"
            onChange={(e) => onChange(e.target.files?.[0] || null)}
          />
          <Upload className="w-8 h-8 text-white/20 mx-auto mb-2" />
          <p className="text-xs text-white/40">
            Dodaj projekt w PDF lub zdjęcie instalacji (max 5MB)
          </p>
        </div>
      ) : (
        <div className="relative bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-4">
          {isPdf ? (
            <div className="bg-red-500/20 p-3 rounded-lg">
              <FileText className="text-red-500" />
            </div>
          ) : (
            <img src={preview!} className="w-12 h-12 object-cover rounded-md" />
          )}

          <div className="flex-1 min-w-0">
            <p className="text-sm text-white font-medium truncate">
              {value.name}
            </p>
            <p className="text-[10px] text-white/40 uppercase">
              {(value.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>

          <button
            onClick={() => onChange(null)}
            className="p-2 hover:bg-white/10 rounded-full text-white/40 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

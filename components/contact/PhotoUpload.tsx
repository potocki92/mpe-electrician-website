"use client";
import React, { useState, useRef, useEffect } from "react";
import { Upload, X, ImageIcon } from "lucide-react";

interface PhotoUploadProps {
  value?: File;
  onChange: (file: File | null) => void;
}

export function PhotoUpload({ value, onChange }: PhotoUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!value) {
      setPreview(null);
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result as string);
    reader.readAsDataURL(value);
  }, [value]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onChange(file);
  };

  const remove = () => {
    onChange(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-2">
        Zdjęcie instalacji (opcjonalnie)
      </label>
      <p className="text-xs text-muted-foreground mb-3">
        Możesz załączyć zdjęcie obecnej instalacji, aby ułatwić wycenę.
      </p>

      {!preview ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all duration-200"
        >
          <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">
            Kliknij, aby dodać zdjęcie
          </p>
          <p className="text-xs text-muted-foreground mt-1">JPG, PNG do 5MB</p>
        </div>
      ) : (
        <div className="relative border border-border rounded-xl overflow-hidden">
          <img
            src={preview}
            alt="Podgląd"
            className="w-full h-48 object-cover"
          />
          <button
            type="button"
            onClick={remove}
            className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm p-2 rounded-full hover:bg-background transition-colors"
          >
            <X className="w-4 h-4 text-foreground" />
          </button>
          <div className="absolute bottom-2 left-2 flex items-center gap-2 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full">
            <ImageIcon className="w-4 h-4 text-primary" />
            <span className="text-xs text-foreground">{value?.name}</span>
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        className="hidden"
      />
    </div>
  );
}

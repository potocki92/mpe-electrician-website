"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { planKey } from "@/lib/plan";

export async function picture(file: File) {
  const ext = (
    { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" } as Record<
      string,
      string
    >
  )[file.type];
  if (!ext || file.size > 12 * 1024 * 1024)
    throw Error("Wybierz JPG, PNG lub WebP do 12 MB.");
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    if (!img.naturalWidth || !img.naturalHeight) throw Error();
    return {
      id: crypto.randomUUID() + "." + ext,
      ratio: img.naturalWidth / img.naturalHeight,
    };
  } catch {
    throw Error("Nie udało się odczytać obrazu.");
  } finally {
    URL.revokeObjectURL(url);
  }
}
export function PrivateImage({
  project,
  id,
  file,
  alt,
}: {
  project: string;
  id: string;
  file?: File;
  alt: string;
}) {
  const [src, set] = useState("");
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let live = true,
      url = "";
    set("");
    async function load() {
      try {
        const blob =
          file ||
          (
            await createClient()
              .storage.from("mpe-plans")
              .download(planKey(project, id))
          ).data;
        if (!blob) throw Error();
        if (live) {
          url = URL.createObjectURL(blob);
          set(url);
        }
      } catch {
        if (live) set("error");
      }
    }
    void load();
    return () => {
      live = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [project, id, file, attempt]);
  if (src === "error")
    return (
      <button
        type="button"
        className="absolute left-2 top-2 z-20 rounded-lg bg-black p-3 text-white"
        onClick={(e) => {
          e.stopPropagation();
          retry((n) => n + 1);
        }}
      >
        Błąd obrazu · ponów
      </button>
    );
  return src ? (
    <img
      src={src}
      alt={alt}
      draggable={false}
      className="pointer-events-none absolute inset-0 size-full object-contain"
    />
  ) : (
    <span className="text-black">Wczytywanie…</span>
  );
}

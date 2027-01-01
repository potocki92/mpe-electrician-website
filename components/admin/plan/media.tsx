"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { planKey } from "@/lib/plan";

import { renderPage } from "./pdf";

export async function loadPlanImage(project: string, id: string) {
  if (/^pdf:[0-9a-f-]{36}$/.test(id)) {
    const response = await fetch("/admin/attachments/" + id.slice(4), {
      cache: "no-store",
      credentials: "same-origin",
    });
    if (!response.ok) throw Error("Załącznik PDF jest niedostępny.");
    const blob = await response.blob();
    return renderPage(new File([blob], "plan.pdf", {type:"application/pdf"}), 1);
  }
  const { data, error } = await createClient().storage.from("mpe-plans")
    .download(planKey(project, id));
  if (error || !data) throw Error("Nie udało się pobrać rzutu.");
  return data;
}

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
        const blob = file || await loadPlanImage(project, id);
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

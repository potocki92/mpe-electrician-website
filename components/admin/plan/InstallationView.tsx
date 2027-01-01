"use client";
import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const table = "mpe_installation_views";
type Part = "plan" | "board";
type Change = { revision: number; data: Record<string, unknown> };

function valid(part: Part, change: Change) {
  if (!Number.isSafeInteger(change?.revision) || change.revision < 1 ||
      !change.data || typeof change.data !== "object" || Array.isArray(change.data))
    return false;
  return part === "board" ||
    ["points", "routes", "circuits", "layers"].every(k => Array.isArray(change.data[k]));
}

async function unpack(input: string) {
  const bytes = Uint8Array.from(atob(input), ch => ch.charCodeAt(0));
  const {DecompressionStream} = globalThis as unknown as {DecompressionStream:new (format: "gzip") => TransformStream<Uint8Array, Uint8Array>};
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Response(stream).text();
}

export function InstallationView({project}: {project: string}) {
  const [html, display] = useState("");
  const [error, fail] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    let active = true;
    const db = createClient();
    const rows = () => db.from(table).select("part,body,revision").eq("project_id", project);
    async function load() {
      const {data, error} = await rows().like("part","module%").order("part");
      if (error || !data?.length) throw Error();
      const page = await unpack(data.map(r => r.body).join(""));
      if (active) display(page.replace("</head>", "<style>.mpebar button{color:#193e35}.mpebar .warn{color:#ffdc92}</style></head>"));
    }
    async function receive(event: MessageEvent) {
      const child = frame.current?.contentWindow;
      if (!active || !child || event.source !== child || event.origin !== "null" ||
          event.data?.type !== "installation") return;
      const {id, part, write} = event.data;
      if (!Number.isSafeInteger(id) || (part !== "plan" && part !== "board")) return;
      const reply = (status: number, data: unknown = null) => {
        if (active && frame.current?.contentWindow === child)
          child.postMessage({type:"installation-reply",id,status,data}, "*");
      };
      try {
        if (write === null) {
          const {data,error} = await rows().eq("part",part).single();
          if (error || !data) return reply(404);
          return reply(200,{revision:data.revision,data:data.body});
        }
        if (!valid(part,write)) return reply(400);
        const {data,error} = await db.from(table)
          .update({body:write.data,revision:write.revision+1})
          .eq("project_id",project).eq("part",part).eq("revision",write.revision)
          .select("revision").maybeSingle();
        if (error) return reply(500);
        if (!data) return reply(409);
        reply(200,{revision:data.revision});
      } catch { reply(500); }
    }
    window.addEventListener("message",receive);
    load().catch(()=>{if(active) fail(true)});
    return () => {
      active=false;
      window.removeEventListener("message",receive);
    };
  },[project]);
  return <div className="flex h-dvh flex-col bg-white text-sm text-slate-900">
    <nav className="flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2">
      <a href="/admin?view=projects">← Projekty</a>
      <a className="rounded-lg border px-3 py-2 font-semibold" href={"/admin/plan?project="+project+"&source=e2"}>Rzut E-2 i wycena →</a>
    </nav>
    {error ? <p className="p-5">Nie udało się otworzyć modelu instalacji. <button onClick={()=>location.reload()} className="underline">Spróbuj ponownie</button></p> :
      html ? <iframe ref={frame} sandbox="allow-scripts allow-forms allow-downloads allow-modals"
        className="min-h-0 w-full flex-1 border-0" title="Instalacje domu" srcDoc={html}/> :
        <p className="p-5">Wczytuję instalacje…</p>}
  </div>;
}

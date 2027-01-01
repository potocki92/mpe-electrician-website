"use client";
import {useEffect, useState} from "react";
import {createClient} from "@/lib/supabase/client";
import type {Floor} from "@/lib/plan";
import {Editor} from "./Editor";
import {InstallationView} from "./InstallationView";

export function InlinePlan({id}:{id:string}) {
  const [open, show] = useState<boolean>();
  return <div className="mt-4 min-w-0">
    <button type="button" aria-expanded={!!open} aria-controls={"plan-"+id}
      className="h-12 w-full rounded-xl bg-primary px-4 font-semibold text-primary-foreground sm:w-auto"
      onClick={()=>show(!open)}>{open ? "Zwiń plan instalacji" : "Plan instalacji"}</button>
    <div id={"plan-"+id} hidden={!open} className="mt-3 overflow-hidden rounded-xl border">
      {open!==undefined && <PlanWorkspace id={id} inline />}
    </div>
  </div>;
}

export function PlanWorkspace({id,inline=false,startEditor=false}:{id:string;inline?:boolean;startEditor?:boolean}) {
  const model = id==="b400cd1b-4723-4c43-8881-3bc7a9c440ee";
  const [editor, select] = useState(!model || startEditor || (typeof window !== "undefined" && location.hash==="#offline"));
  const [attempt,retry] = useState(0);
  const [data, set] = useState<{
    name: string;
    floors: Floor[];
    revision: number;
  }>();
  const [failed, fail] = useState(false);
  useEffect(() => {

    let active = true;
    const db = createClient();
    async function load() {
      try {
        const [p, d] = await Promise.all([
          db.from("mpe_projects").select("title").eq("id", id).single(),
          db
            .from("mpe_installation_plans")
            .select("revision,floors")
            .eq("project_id", id)
            .maybeSingle(),
        ]);
        if (!p.data || d.error) throw Error();
        if (active)
          set({
            name: p.data.title,
            revision: d.data?.revision || 0,
            floors: d.data?.floors || [],
          });
      } catch {
        if (active) fail(true);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [id, attempt]);

  if (failed) return <button className="p-4" onClick={()=>{fail(false);retry(i=>i+1)}}>Nie udało się otworzyć planu. Spróbuj ponownie</button>;
  if (!data) return <p role="status" className="p-4">Otwieram plan…</p>;
  return <section aria-label="Plan instalacji" className={"flex min-w-0 flex-col overflow-hidden bg-background " + (inline?"h-[calc(100dvh-9rem)] min-h-[530px] lg:h-[85dvh]":"h-dvh")}>
    {(model || !inline) && <div className="flex shrink-0 items-center gap-1 overflow-x-auto border-b p-1.5 text-xs font-semibold">
      {!inline && <a className="shrink-0 p-2" href={"/admin?view=projects&id="+id}>← Projekt</a>}
      {model && [false,true].map(value=><button type="button" key={String(value)} aria-pressed={editor===value}
        className={"min-h-10 shrink-0 rounded-lg px-3 "+(editor===value?"bg-emerald-800 text-white":"bg-muted text-foreground")}
        onClick={()=>select(value)}>{value?"Rzut E-2 i wycena":"Instalacje domu"}</button>)}
    </div>}
    {model && <div hidden={editor} className="min-h-0 flex-1"><InstallationView project={id}/></div>}
    <div hidden={!editor} className="min-h-0 flex-1"><Editor project={id} initial={data}/></div>
  </section>;
}

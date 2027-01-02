"use client";
import {useEffect, useState} from "react";
import {createClient} from "@/lib/supabase/client";
import type {Floor} from "@/lib/plan";
import {Editor} from "./Editor";
import {nativeFloors, type Model} from "./InstallationView";

export function InlinePlan({id}:{id:string}) {
  const [open, show] = useState<boolean>();
  return <div className="mt-4 min-w-0">
    <button type="button" aria-expanded={!!open} aria-controls={"plan-"+id}
      className={open?"text-sm font-semibold text-primary":"h-12 w-full rounded-xl bg-primary px-4 font-semibold text-primary-foreground sm:w-auto"}
      onClick={()=>show(!open)}>{open ? "Zwiń plan instalacji" : "Plan instalacji"}</button>
    <div id={"plan-"+id} hidden={!open} className="mt-3 -mx-3 overflow-hidden rounded-xl border sm:mx-0">
      {open!==undefined && <PlanWorkspace id={id} inline />}
    </div>
  </div>;
}

export function PlanWorkspace({id,inline=false,startEditor=false}:{id:string;inline?:boolean;startEditor?:boolean}) {
  const model = id==="b400cd1b-4723-4c43-8881-3bc7a9c440ee";
  const [editor, select] = useState(!model || startEditor || (typeof window !== "undefined" && location.hash==="#offline"));
  const [home, setHome] = useState<{name:string;revision:number;floors:Floor[];model:Model;off:string[]}>();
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
        const [p, d, v] = await Promise.all([

          db.from("mpe_projects").select("title").eq("id", id).single(),
          db
            .from("mpe_installation_plans")
            .select("revision,floors")
            .eq("project_id", id)
            .maybeSingle(),
          model ? db.from("mpe_installation_views").select("part,body,revision").eq("project_id",id).in("part",["plan","geometry","board"]) : null,
        ]);
        if (!p.data || d.error) throw Error();
        if (active && model) {
          const plan=v?.data?.find(r=>r.part==="plan");
          const geometry=v?.data?.find(r=>r.part==="geometry");
          const board=v?.data?.find(r=>r.part==="board");
          if(plan && geometry){
            setHome({name:"Instalacje",revision:plan.revision,model:plan.body,
              floors:nativeFloors(plan.body,geometry.body),
              off:Object.entries(board?.body?.switches||{}).filter(([,v])=>v!=="on").map(([n])=>"Q"+n.padStart(2,"0"))});
          }else select(true);
        }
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
  }, [id, attempt, model]);

  if (failed) return <button className="p-4" onClick={()=>{fail(false);retry(i=>i+1)}}>Nie udało się otworzyć planu. Spróbuj ponownie</button>;
  if (!data) return <p role="status" className="p-4">Otwieram plan…</p>;
  return <section aria-label="Plan instalacji" className={"flex min-w-0 flex-col overflow-hidden bg-background " + (inline?"h-[calc(100dvh-9rem)] min-h-[530px] lg:h-[85dvh]":"h-dvh")}>
    {!inline && <a className="shrink-0 p-2 text-sm" href={"/admin?view=projects&id="+id}>← Projekt</a>}
    {model && !home && <p className="p-2 text-xs">Model niedostępny. Wyświetlam E-2.</p>}
    {home && <div hidden={editor} className="min-h-0 flex-1">
      <Editor project={id} initial={home} alternate={()=>select(true)}/>
    </div>}
    <div hidden={!!home && !editor} className="min-h-0 flex-1">
      <Editor project={id} initial={data} alternate={home?()=>select(false):undefined}/>
    </div>
  </section>;
}

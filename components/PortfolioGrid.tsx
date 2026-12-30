"use client";
import {useEffect,useRef,useState} from "react";
import {X,ChevronLeft,ChevronRight} from "lucide-react";
import {type Project,photoUrl} from "@/lib/portfolio";

export function PortfolioGrid({projects}:{projects:Project[]}){
  const [filter,setFilter]=useState("");
  const [limit,setLimit]=useState(6);
  const [open,select]=useState<Project>();
  const [index,setIndex]=useState(0);
  const dialog=useRef<HTMLDialogElement>(null);
  const rows=projects.filter(p=>!filter||p.category===filter);
  const groups=[...new Set(projects.map(p=>p.category))];
  useEffect(()=>{
    if(!open)return;
    const el=dialog.current!;
    const old=document.body.style.overflow;
    document.body.style.overflow="hidden";
    el.showModal();
    return ()=>{el.close();document.body.style.overflow=old;};
  },[open]);
  function change(n:number){if(open)setIndex(i=>(i+n+open.photos.length)%open.photos.length);}
  return <>
    {groups.length>1&&<div className="mb-6 flex flex-wrap gap-2">{["",...groups].map(g=><button key={g} aria-pressed={g===filter}
      className={"rounded-full border px-4 py-2 text-sm "+(filter===g?"bg-primary text-black":"bg-card")} onClick={()=>{setFilter(g);setLimit(6);}}>{g||"Wszystkie"}</button>)}</div>}
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {rows.slice(0,limit).map(p=><button key={p.id} onClick={()=>{setIndex(0);select(p);}} className="group overflow-hidden rounded-2xl border bg-card text-left">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img loading="lazy" decoding="async" src={photoUrl(p.id,p.photos[0])} alt={[p.title,p.city].filter(Boolean).join(" • ")} className="size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"/>
          <span className="absolute bottom-3 right-3 rounded-full bg-black/80 px-3 py-1 text-xs text-white">1 / {p.photos.length}</span>
        </div>
        <div className="space-y-2 p-5"><p className="text-sm text-primary">{[p.category,p.city].filter(Boolean).join(" • ")}</p>
          <h3 className="break-words text-xl font-bold">{p.title}</h3><p className="line-clamp-3 break-words text-sm text-muted-foreground">{p.description}</p></div>
      </button>)}
    </div>
    {rows.length>limit&&<button className="mt-5 rounded-xl border p-3" onClick={()=>setLimit(n=>n+6)}>Pokaż więcej</button>}
    <dialog ref={dialog} onClose={()=>select(undefined)} aria-label={open?.title||"Galeria"} onKeyDown={e=>{if(e.key==="ArrowLeft")change(-1);if(e.key==="ArrowRight")change(1);}}
      className="fixed inset-0 m-auto max-h-[95dvh] w-[94vw] max-w-4xl overflow-auto rounded-2xl bg-card text-foreground backdrop:bg-black/90">
      {open&&<>
        <div className="flex items-center justify-between gap-3 p-4"><h3 className="break-words font-bold">{open.title}</h3><button className="p-3" aria-label="Zamknij" onClick={()=>dialog.current?.close()}><X/></button></div>
        <img className="h-[55dvh] w-full bg-black object-contain" src={photoUrl(open.id,open.photos[index])} alt={open.title+" • "+(index+1)}/>
        {open.photos.length>1&&<div className="flex items-center justify-center gap-6"><button className="p-3" aria-label="Poprzednie zdjęcie" onClick={()=>change(-1)}><ChevronLeft/></button>
          <span aria-live="polite">{index+1} / {open.photos.length}</span><button aria-label="Następne zdjęcie" className="p-3" onClick={()=>change(1)}><ChevronRight/></button></div>}
        <p className="whitespace-pre-wrap break-words p-5 text-sm">{open.description}</p>
      </>}
    </dialog>
  </>;
}

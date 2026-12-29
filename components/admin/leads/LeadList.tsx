"use client";

import { useMemo,useState } from "react";
import { Search, Phone, Mail, CalendarDays, MapPin, Paperclip, ChevronDown, MessageSquare, Trash2, RotateCcw, Inbox, Archive, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LeadReplyComposer } from "./LeadReplyComposer";
import { deleteLead,setLeadTrashed } from "@/lib/supabase/admin-queries";
import type {Lead} from "@/types/domain";

interface LeadListProps {leads:Lead[];onStatusChange:(id:string,status:string)=>Promise<void>;onMutation:()=>Promise<void>;}
const statuses=[
  {value:"new",label:"Nowe",color:"text-yellow-400 bg-yellow-500/10"},
  {value:"contacted",label:"W kontakcie",color:"text-blue-400 bg-blue-500/10"},
  {value:"completed",label:"Zakończone",color:"text-emerald-400 bg-emerald-500/10"},
  {value:"archived",label:"Archiwum",color:"text-muted-foreground bg-muted"},
];
const timelines={asap:"Jak najszybciej",this_month:"W tym miesiącu",flexible:"Elastycznie",quote_only:"Tylko wycena"};
const date=(v:string)=>v?new Date(v).toLocaleDateString("pl-PL",{timeZone:"Europe/Warsaw"}):"—";
export function LeadList({leads,onStatusChange,onMutation}:LeadListProps){
  const [query,setQuery]=useState("");
  const [filter,setFilter]=useState("active");
  const [sort,setSort]=useState("recent");
  const [pending,setPending]=useState<string|null>(null);
  const [replyId,setReplyId]=useState<string|null>(null);
  const [error,setError]=useState("");
  const [feedback,setFeedback]=useState("");
  const counts=useMemo(()=>({active:leads.filter(l=>!l.deleted_at&&l.status!=="archived").length,
    new:leads.filter(l=>!l.deleted_at&&l.status==="new").length,
    contacted:leads.filter(l=>!l.deleted_at&&l.status==="contacted").length,
    completed:leads.filter(l=>!l.deleted_at&&l.status==="completed").length,
    archived:leads.filter(l=>!l.deleted_at&&l.status==="archived").length,
    trash:leads.filter(l=>!!l.deleted_at).length}),[leads]);
  const tabs=[{key:"active",label:"Skrzynka",icon:Inbox},{key:"new",label:"Nowe",icon:MessageSquare},{key:"contacted",label:"W kontakcie",icon:Phone},{key:"completed",label:"Zakończone",icon:CheckCircle2},{key:"archived",label:"Archiwum",icon:Archive},{key:"trash",label:"Kosz",icon:Trash2}] as const;
  const visible=useMemo(()=>{
    const search=query.trim().toLocaleLowerCase("pl");
    return leads.filter(l=>{
      if(filter==="trash"? !l.deleted_at : l.deleted_at || (filter==="active"?l.status==="archived":l.status!==filter))return false;
      return !search||[l.name,l.email,l.phone,l.location,l.message,...(l.service_names??l.service_type??[])].some(v=>(v??"").toLocaleLowerCase("pl").includes(search));
    }).sort((a,b)=>sort==="oldest"?a.created_at.localeCompare(b.created_at):sort==="name"?a.name.localeCompare(b.name,"pl"):b.created_at.localeCompare(a.created_at));
  },[leads,query,filter,sort]);
  const mutate=async(id:string,action:()=>Promise<unknown>,message:string)=>{
    if(pending)return;
    setPending(id);setError("");setFeedback("");
    try{await action();await onMutation();setFeedback(message);}
    catch{setError("Nie udało się zapisać zmiany. Odśwież panel i spróbuj ponownie.");}
    finally{setPending(null);}
  };
  return <section className="space-y-4">
      <div className="rounded-xl border border-border bg-card p-3 flex flex-wrap gap-2">
        {tabs.map(({key,label,icon:Icon})=><button key={key} type="button" aria-pressed={filter===key} onClick={()=>{setFilter(key);setReplyId(null);}} className={"inline-flex gap-2 items-center rounded-lg px-3 py-2 text-xs sm:text-sm transition-colors "+(filter===key?"bg-primary text-primary-foreground font-medium":"hover:bg-muted text-muted-foreground")}>
          <Icon className="h-4 w-4"/>{label}<span className={"rounded px-1.5 tabular-nums "+(filter===key?"bg-black/10":"bg-muted")}>{counts[key]}</span>
        </button>)}
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"/><Input className="pl-9 bg-card" aria-label="Szukaj zgłoszenia" placeholder="Szukaj klienta, usługi, telefonu, wiadomości…" value={query} onChange={e=>setQuery(e.target.value)}/></div>
        <select aria-label="Sortowanie zgłoszeń" className="bg-card rounded-md border border-border px-3 h-10 text-sm" value={sort} onChange={e=>setSort(e.target.value)}><option value="recent">Od najnowszych</option><option value="oldest">Od najstarszych</option><option value="name">Imię i nazwisko A–Z</option></select>
      </div>
      {filter==="trash"&&<p className="rounded-lg border border-border p-3 text-xs text-muted-foreground">Zgłoszenia w koszu nie pojawiają się w skrzynce. Przywrócenie zachowuje poprzedni status i historię. Trwałe usunięcie jest dostępne dla zgłoszeń bez załączników; zgłoszenia z plikami pozostają w koszu, aby nie osierocić plików.</p>}
      {error&&<p role="alert" className="text-sm text-red-400">{error}</p>}
      {feedback&&<p role="status" className="text-sm text-emerald-400">{feedback}</p>}
      <p className="text-xs text-muted-foreground">{visible.length} zgłoszeń</p>
      {!visible.length&&<div className="rounded-xl bg-card border border-dashed border-border p-10 text-center text-sm text-muted-foreground"><Inbox className="mx-auto mb-2 h-7 w-7 opacity-60"/>Brak zgłoszeń pasujących do filtra.</div>}
      {visible.map(lead=>{
        const status=statuses.find(s=>s.value===lead.status)??statuses[0];
        return <details key={lead.id} className="group rounded-xl bg-card border border-border overflow-hidden">
          <summary className="cursor-pointer list-none p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <div aria-hidden className="mt-1 h-9 w-9 flex shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">{(lead.name||"?").slice(0,1).toUpperCase()}</div>
              <div className="min-w-0">
                <div className="flex items-center flex-wrap gap-2"><h3 className="font-semibold break-words">{lead.name}</h3><span className={"px-2 py-1 text-[11px] rounded-md font-medium "+status.color}>{lead.deleted_at?"W koszu":status.label}</span></div>
                <p className="text-sm text-muted-foreground mt-1 break-words">{(lead.service_names??lead.service_type??[]).join(" · ")||"Brak wybranych usług"}</p>
                <p className="text-xs text-muted-foreground mt-1">{date(lead.created_at)}{lead.location?" • "+lead.location:""}</p>
                {lead.message&&<p className="text-xs text-muted-foreground mt-1 line-clamp-1 break-words">{lead.message}</p>}
              </div>
            </div>
            <ChevronDown className="w-5 h-5 text-muted-foreground group-open:rotate-180 transition-transform"/>
          </summary>
          <div className="border-t border-border p-4 sm:p-5 space-y-5">
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <a className="flex items-center gap-2 text-foreground hover:text-yellow-400 break-all" href={"tel:"+lead.phone}><Phone className="shrink-0 w-4 h-4 text-muted-foreground"/>{lead.phone}</a>
              <a className="flex items-center gap-2 text-foreground hover:text-yellow-400 break-all" href={"mailto:"+encodeURIComponent(lead.email)}><Mail className="shrink-0 w-4 h-4 text-muted-foreground"/>{lead.email}</a>
              {lead.location&&<p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-muted-foreground shrink-0"/>{lead.location}</p>}
              <p className="flex items-center gap-2"><CalendarDays className="w-4 h-4 text-muted-foreground shrink-0"/>{lead.preferred_date?date(lead.preferred_date):lead.timeline?timelines[lead.timeline]:"Termin nieokreślony"}</p>
            </div>
            {lead.message&&<div className="rounded-lg bg-background/50 p-4"><p className="text-xs text-muted-foreground mb-2">Wiadomość klienta</p><p className="text-sm whitespace-pre-wrap break-words leading-6">{lead.message}</p></div>}
            {lead.file_url&&<Button asChild size="sm" variant="outline"><a href={"/admin/attachments/"+lead.id} target="_blank" rel="noreferrer"><Paperclip className="w-4 h-4 mr-2"/>Otwórz załącznik</a></Button>}
            {lead.deleted_at?<div className="flex flex-wrap gap-2 pt-3 border-t border-border">
              <Button size="sm" variant="outline" disabled={pending!==null} onClick={()=>void mutate(lead.id,()=>setLeadTrashed(lead.id,false),"Przywrócono zgłoszenie.")}><RotateCcw className="h-4 w-4 mr-2"/>Przywróć</Button>
              {!lead.file_url&&<Button size="sm" variant="destructive" disabled={pending!==null} onClick={()=>{if(window.confirm("Trwale usunąć zgłoszenie i przypisaną historię odpowiedzi? Tej operacji nie można cofnąć."))void mutate(lead.id,()=>deleteLead(lead.id),"Trwale usunięto zgłoszenie.");}}><Trash2 className="h-4 w-4 mr-2"/>Usuń trwale</Button>}
            </div>:<>
              <div className="flex flex-wrap gap-2 items-center pt-3 border-t border-border">
                <Button size="sm" onClick={()=>setReplyId(replyId===lead.id?null:lead.id)}><Mail className="h-4 w-4 mr-2"/>{replyId===lead.id?"Zwiń odpowiedzi":"Odpowiedz / historia"}</Button>
                <label htmlFor={"status-"+lead.id} className="sr-only">Zmień status</label>
                <select id={"status-"+lead.id} className="rounded-md border border-border h-9 px-3 bg-background text-sm" value={lead.status} disabled={pending!==null} onChange={e=>{const value=e.target.value;void mutate(lead.id,()=>onStatusChange(lead.id,value),"Zmieniono status.");}}>{statuses.map(s=><option key={s.value} value={s.value}>{s.label}</option>)}</select>
                <Button size="sm" variant="ghost" className="text-red-400" disabled={pending!==null} onClick={()=>{if(window.confirm("Przenieść zgłoszenie do kosza? Będzie można je przywrócić."))void mutate(lead.id,()=>setLeadTrashed(lead.id,true),"Przeniesiono zgłoszenie do kosza.");}}><Trash2 className="h-4 w-4 mr-1"/>Usuń</Button>
                {pending===lead.id&&<span className="text-xs text-muted-foreground">Zapisywanie…</span>}
              </div>
              {replyId===lead.id&&<LeadReplyComposer lead={lead} onMutation={onMutation}/>}
            </>}
          </div>
        </details>;
      })}
  </section>;
}

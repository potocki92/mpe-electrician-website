"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {ChevronLeft,ChevronRight,CalendarDays} from "lucide-react";
import {AdminHeader} from "@/components/admin/AdminHeader";
import {AdminDrawer} from "@/components/admin/AdminDrawer";
import {Visit,Estimate,input} from "@/components/admin/WorkForms";
import {WorkHistory} from "@/components/admin/WorkHistory";
import {Button} from "@/components/ui/button";
import {useAdminAuth} from "@/hooks/useAdminAuth";
import {getLeads} from "@/lib/supabase/admin-queries";
import {createClient} from "@/lib/supabase/client";
import {createLeadSearch} from "@/lib/contact/lead-search";
import {type Job,type Quote,onDay,monthGrid,warsaw,datePL,period} from "@/lib/work";
import {states,type Task} from "@/lib/logistics";
import type {Lead} from "@/types/domain";

type Panel={lead:Lead;view:"termin"|"wycena"|"historia";job?:Job;source?:Quote};
const names={termin:"Termin realizacji",wycena:"Wycena",historia:"Historia współpracy"};
export default function Calendar(){
  const {user,logout,isLoading}=useAdminAuth();
  const [leads,setLeads]=useState<Lead[]>([]);
  const [jobs,setJobs]=useState<Job[]>([]);
  const [tasks,setTasks]=useState<(Task&{mpe_projects:{title:string}|null})[]>([]);
  const [day,setDay]=useState(()=>warsaw());
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  const [panel,setPanel]=useState<Panel>();
  const [choose,setChoose]=useState(false);
  const [search,setSearch]=useState("");
  const [busy,lock]=useState(false);
  const [dirty,setDirty]=useState(false);
  const [feedback,setFeedback]=useState("");
  const [revision,reload]=useState(0);
  useEffect(()=>{
    if(!user)return;
    let cancelled=false;
    setLoading(true);setError("");
    async function read(){
      const clients=(await getLeads()).filter(l=>!l.deleted_at);
      const visits:Job[]=[];
      for(let start=0;;start+=500){
        const {data,error}=await createClient().from("mpe_jobs").select("*").neq("state","cancelled").order("starts").order("id").range(start,start+499);
        if(error)throw error;
        visits.push(...data);
        if(data.length<500)break;
      }
      const stages:typeof tasks=[];
      for(let start=0;;start+=500){
        const {data,error}=await createClient().from("mpe_schedule").select("*,mpe_projects(title)").neq("state","cancelled").order("starts").order("id").range(start,start+499);
        if(error)throw error;
        stages.push(...data as unknown as typeof tasks);
        if(data.length<500)break;
      }
      if(cancelled)return;
      setTasks(stages);
      setLeads(clients);setJobs(visits);
      const params=new URLSearchParams(location.search);
      const lead=clients.find(l=>l.id===params.get("lead"));
      const view=params.get("view");
      if(lead&& (view==="termin"||view==="wycena"||view==="historia")){
        setPanel({lead,view});
        history.replaceState(history.state,"","/admin/kalendarz");
      }else if(params.has("lead"))setError("Zgłoszenie jest niedostępne.");
    }
    void read().catch(()=>{if(!cancelled)setError("Nie udało się odczytać kalendarza.");}).finally(()=>{if(!cancelled)setLoading(false);});
    return ()=>{cancelled=true;};
  },[user,revision]);
  useEffect(()=>{
    if(!dirty&&!busy)return;
    const warn=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=true;};
    window.addEventListener("beforeunload",warn);
    return ()=>window.removeEventListener("beforeunload",warn);
  },[dirty,busy]);
  if(!user)return <div className="p-8">{isLoading?"Sprawdzam dostęp…":<Link href="/admin/login">Zaloguj się</Link>}</div>;
  const month=day.slice(0,7);
  const shift=(n:number)=>setDay(new Date(Date.UTC(+month.slice(0,4),+month.slice(5)-1+n,1)).toISOString().slice(0,10));
  const today=warsaw();
  const scheduled=tasks.filter(t=>onDay(t,day));
  const selected=jobs.filter(j=>onDay(j,day));
  const upcoming=jobs.filter(j=>j.starts.slice(0,10)>today&&j.state==="planned"&&!onDay(j,day)).slice(0,5);
  const match=createLeadSearch(search);
  const matches=leads.filter(l=>match(l.phone,[l.name,l.location,l.email]));
  const close=()=>{setPanel(undefined);setChoose(false);setDirty(false);};
  const open=(lead:Lead,view:Panel["view"],job?:Job,source?:Quote)=>{
    setChoose(false);setDirty(false);setPanel({lead,view,job,source});
  };
  const save=(row:Job)=>{
    setJobs(old=>[...old.filter(j=>j.id!==row.id),row].sort((a,b)=>a.starts.localeCompare(b.starts)));
    setDay(row.starts.slice(0,10));setFeedback(row.state==="cancelled"?"Termin anulowany.":"Termin zapisany.");close();
  };
  function card(j:Job){
    const l=leads.find(l=>l.id===j.lead_id);
    if(!l)return null;
    return <article className="rounded-2xl border bg-card p-4" key={j.id}>
      <button className="w-full space-y-1 text-left" onClick={()=>open(l,"termin",j)}>
        <span className="text-sm font-medium text-primary">{period(j)}</span>
        <p className="font-semibold">{j.title}{j.state==="done"?" • Wykonane":""}</p>
        <p className="break-words text-sm text-muted-foreground">{l.name} · {j.address}</p>
      </button>
      <div className="mt-3 flex flex-wrap gap-3 text-sm"><button onClick={()=>open(l,"wycena")}>Wycena</button><button onClick={()=>open(l,"historia")}>Historia</button><Link href={"/admin?lead="+l.id}>Zgłoszenie →</Link></div>
    </article>;
  }
  const callbacks={busy,lock,dirty:setDirty};
  return <div className="min-h-dvh bg-background">
    <AdminHeader onLogout={logout}/>
    <main className="mx-auto max-w-6xl space-y-5 px-4 py-6">
      <Link href="/admin" className="text-sm text-muted-foreground">← Zgłoszenia</Link>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Kalendarz realizacji</h1>
        <Button variant="outline" asChild><Link href="/admin/realizacja?tab=schedule">Harmonogram prac</Link></Button>
        <Button disabled={loading} onClick={()=>{setSearch("");setChoose(true);}}>+ Dodaj termin</Button>
      </div>
      {error&&<p role="alert" className="text-red-300">{error} <button onClick={()=>reload(v=>v+1)}>Ponów</button></p>}
      {feedback&&<p role="status" className="text-emerald-400">{feedback}</p>}
      <div className="grid items-start gap-5 lg:grid-cols-[1.25fr_1fr]">
        <section className="rounded-2xl border bg-card p-2 sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <Button aria-label="Poprzedni miesiąc" variant="ghost" onClick={()=>shift(-1)}><ChevronLeft/></Button>
            <h2 className="font-semibold capitalize">{new Date(month+"-01T12:00Z").toLocaleDateString("pl-PL",{month:"long",year:"numeric",timeZone:"UTC"})}</h2>
            <Button aria-label="Następny miesiąc" variant="ghost" onClick={()=>shift(1)}><ChevronRight/></Button>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {["Pn","Wt","Śr","Cz","Pt","So","Nd"].map(d=><span className="pb-2 text-center text-xs text-muted-foreground" key={d}>{d}</span>)}
            {monthGrid(month).map(d=>{
              const count=jobs.filter(j=>onDay(j,d)).length+tasks.filter(t=>onDay(t,d)).length;
              return <button key={d} aria-label={datePL(d)+", liczba terminów "+count} aria-pressed={day===d} onClick={()=>{setDay(d);setFeedback("");}}
                className={"flex min-h-12 flex-col items-center justify-center rounded-lg text-sm sm:min-h-16 "+(day===d?"bg-primary font-bold text-black":d===today?"border border-primary":"hover:bg-muted "+(d.startsWith(month)?"":"text-muted-foreground"))}>
                {Number(d.slice(8))}<span className={"h-2 w-2 rounded-full "+(count?(day===d?"bg-black":"bg-primary"):"")}/>
              </button>;
            })}
          </div>
          <div className="mt-4 flex items-center justify-between px-2 text-xs text-muted-foreground"><span>● Termin · czas polski</span><Button variant="outline" onClick={()=>setDay(today)}>Dzisiaj</Button></div>
        </section>
        <section className="space-y-3">
          <div className="flex items-center justify-between"><h2 className="flex gap-2 font-semibold"><CalendarDays size={20}/>{datePL(day)}</h2><Button variant="ghost" onClick={()=>reload(v=>v+1)}>Odśwież</Button></div>
          {loading?<p>Ładowanie…</p>:!error&&!selected.length&&!scheduled.length&&<p className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">Brak terminów na ten dzień.</p>}
          {scheduled.map(t=><Link className="block rounded-2xl border bg-card p-4" key={t.id} href={"/admin/realizacja?tab=schedule&project="+t.project_id}>
            <span className="text-sm text-primary">{period(t)}</span>
            <p className="font-semibold">{t.title} · {states[t.state]}</p>
            <p className="text-sm text-muted-foreground">{t.mpe_projects?.title} · Harmonogram →</p>
          </Link>)}
          {selected.map(card)}
          {upcoming.length>0&&<h2 className="pt-4 font-semibold">Kolejne terminy</h2>}
          {upcoming.map(card)}
        </section>
      </div>
    </main>
    <AdminDrawer open={choose||!!panel} onClose={close} title={panel?names[panel.view]:"Wybierz zgłoszenie"}
      description={panel?panel.lead.name+" • "+datePL(panel.lead.created_at):datePL(day)} busy={busy} dirty={dirty} scrollKey={panel?.lead.id+":" + panel?.view}>
      {choose&&<div className="space-y-3">
        <input aria-label="Szukaj zgłoszenia" className={input} placeholder="Imię, telefon lub miejscowość" value={search} onChange={e=>setSearch(e.target.value)}/>
        {matches.map(l=><button key={l.id} className="block w-full rounded-xl border p-3 text-left" onClick={()=>open(l,"termin")}>{l.name} • {l.location}<p className="text-xs text-muted-foreground">{datePL(l.created_at)} · {l.phone}</p></button>)}
        {!matches.length&&<p>Brak zgłoszeń.</p>}
      </div>}
      {panel&&<>
        {panel.view!=="historia"&&<button className="mb-4 text-sm text-primary disabled:opacity-40" disabled={busy||dirty} onClick={()=>open(panel.lead,"historia")}>Historia klienta →</button>}
        {panel.view==="termin"&&<Visit {...callbacks} day={day} lead={panel.lead} job={panel.job} save={save}/>}
        {panel.view==="wycena"&&<Estimate {...callbacks} lead={panel.lead} source={panel.source} save={()=>setFeedback("Wycena zapisana w historii.")}/>}
        {panel.view==="historia"&&<WorkHistory {...callbacks} key={panel.lead.id} lead={panel.lead} leads={leads} jobs={jobs} visit={j=>open(panel.lead,"termin",j)} estimate={q=>open(panel.lead,"wycena",undefined,q)} select={l=>open(l,"historia")}/>}
      </>}
    </AdminDrawer>
  </div>;
}

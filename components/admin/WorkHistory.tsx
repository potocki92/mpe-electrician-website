"use client";
import {useEffect,useState} from "react";
import {OnlineOffer,type Offer} from "./OnlineOffer";
import {SiteAlbum} from "./SiteAlbum";
import {QuoteDecision} from "./QuoteDecision";
import {Button} from "@/components/ui/button";
import {createClient} from "@/lib/supabase/client";
import {type Quote, type Job, money, total, related,period,datePL} from "@/lib/work";
import {input,PdfButton} from "./WorkForms";
import type {Lead} from "@/types/domain";

type Entry={id:string;date:string;title:string;body:string;quote?:Quote};
const labels:Record<string,string>={new:"Nowe",pending:"Oczekujące",completed:"Zakończone",contacted:"W kontakcie",archived:"Archiwum",rejected:"Odrzucone",draft:"Szkic",sent_manual:"Wysłano ręcznie",sent_provider:"Przyjęte przez dostawcę",sending:"Wysyłanie",unknown:"Brak potwierdzenia"};
export function WorkHistory({lead,leads,jobs,visit,estimate,select,busy,lock,dirty}:{
  lead:Lead;leads:Lead[];jobs:Job[];visit:(j?:Job)=>void;estimate:(q?:Quote)=>void;select:(l:Lead)=>void;
  busy:boolean;lock:(v:boolean)=>void;dirty:(v:boolean)=>void
}){
  const [offers,setOffers]=useState<Offer[]>([]);
  const [note,setNote]=useState("");
  const [entries,setEntries]=useState<Entry[]>([]);
  const [error,setError]=useState("");
  const [revision,reload]=useState(0);
  const [loading,setLoading]=useState(true);
  useEffect(()=>{
    let cancelled=false;
    setLoading(true);setError("");
    const db=createClient();
    async function read(){
      const stream:Entry[]=[{id:lead.id,date:lead.created_at,title:"Zgłoszenie",body:lead.message||lead.service_names?.join(", ")||"Bez opisu"}];
      await Promise.all(["mpe_history","mpe_quotes","lead_replies","mpe_alerts"].map(async table=>{
        for(let start=0;;start+=250){
          const {data,error}=await db.from(table).select("*").eq("lead_id",lead.id).order("id").range(start,start+249);
          if(error) throw error;
          for(const row of data){
            const entry={id:row.id,date:row.created_at};
            if(table==="mpe_quotes")stream.push({...entry,title:"Wycena #"+row.number,body:money(total(row.items))+" brutto",quote:row});
            if(table==="mpe_history")stream.push({...entry,title:row.kind==="job"?"Kalendarz":row.kind==="status"?"Zmiana statusu":"Notatka wewnętrzna",body:row.kind==="status"?(labels[row.body]||row.body):row.body});
            if(table==="lead_replies")stream.push({...entry,date:row.sent_at||row.created_at,title:labels[row.state]||"Korespondencja",body:row.subject+"\n"+row.body});
            if(table==="mpe_alerts"&&row.kind==="reminder")stream.push({id:row.id,date:row.done_at||row.due_at,title:row.done_at?"Przypomnienie wykonane":"Termin przypomnienia",body:row.note});
          }
          if(data.length<250) break;
        }
      }));
      const {data:links,error:linkError}=await db.from("mpe_offers").select("quote_id,state,expires_at,closed_at").eq("lead_id",lead.id).order("created_at",{ascending:false});
      if(!cancelled)setOffers(links||[]);
      if(linkError&&!cancelled)setError("Nie można pobrać stanu linków.");
      if(!cancelled)setEntries(stream.sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)));
    }
    void read().catch(()=>{if(!cancelled)setError("Nie udało się odczytać całej historii.");}).finally(()=>{if(!cancelled)setLoading(false);});
    return ()=>{cancelled=true;};
  },[lead,revision]);
  async function add(){
    lock(true);
    try{
      const {error}=await createClient().from("mpe_history").insert({lead_id:lead.id,body:note.trim()});
      if(error)throw error;
      dirty(false);setNote("");reload(n=>n+1);
    }catch{setError("Nie udało się dodać notatki.");}finally{lock(false);}
  }
  const others=leads.filter(l=>l.id!==lead.id&&related(lead,l));
  return <fieldset disabled={busy} className="min-w-0 space-y-4 text-sm">
    <div className="grid grid-cols-2 gap-2"><Button disabled={!!note} onClick={()=>visit()}>+ Termin</Button><Button disabled={!!note} variant="outline" onClick={()=>estimate()}>+ Wycena</Button></div>
    <SiteAlbum lead={lead.id} lock={lock}/>
    {jobs.filter(j=>j.lead_id===lead.id&&j.state==="planned").map(j=>
      <button key={j.id} disabled={!!note} className="block w-full rounded-xl border border-primary/40 p-3 text-left" onClick={()=>visit(j)}>{j.title}<br/>{period(j)}</button>)}
    <label className="block">Notatka wewnętrzna<textarea value={note} maxLength={2000} className={input} placeholder="Np. ustalenia po rozmowie" onChange={e=>{setNote(e.target.value);dirty(!!e.target.value);}}/></label>
    {note&&<Button disabled={!note.trim()} onClick={add}>Dodaj do historii</Button>}
    {!!others.length&&<details className="rounded-xl border p-3"><summary>Ten sam telefon lub e-mail ({others.length})</summary>
      {others.map(l=><button key={l.id} disabled={!!note} className="block py-3 text-left text-primary" onClick={()=>select(l)}>{l.name} • {datePL(l.created_at)} • {l.location}</button>)}</details>}
    {error&&<p role="alert" className="text-red-300">{error} <button onClick={()=>reload(v=>v+1)}>Odśwież</button></p>}
    {loading&&<p>Wczytywanie historii…</p>}
    {entries.map(e=><article key={e.id} className="space-y-2 border-l-2 border-primary/50 pl-4">
      <time className="text-xs text-muted-foreground">{new Date(e.date).toLocaleString("pl-PL",{timeZone:"Europe/Warsaw",dateStyle:"medium",timeStyle:"short"})}</time>
      <h3 className="font-semibold">{e.title}</h3>
      <p className="max-h-48 overflow-auto whitespace-pre-wrap break-words text-muted-foreground">{e.body}</p>
      {e.quote&&<div className="flex flex-wrap gap-2"><PdfButton quote={e.quote}/><Button disabled={!!note} variant="outline" onClick={()=>estimate(e.quote)}>Nowa wersja</Button></div>}
      {e.quote&&<OnlineOffer id={e.quote.id} offer={offers.find(o=>o.quote_id===e.id)} eligible={!entries.some(x=>x.quote?.accepted_at||Number(x.quote?.number)>Number(e.quote?.number))} lock={lock} reload={()=>reload(v=>v+1)}/>}
      {e.quote&&<QuoteDecision q={e.quote} current={entries.find(x=>x.quote?.accepted_at)?.quote?.number} changed={()=>reload(v=>v+1)} lock={lock}/>}
    </article>)}
  </fieldset>;
}

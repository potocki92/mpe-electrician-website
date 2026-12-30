"use client";
import {useState} from "react";
import {Button} from "@/components/ui/button";
import {createClient} from "@/lib/supabase/client";
import {type Job,type Quote,type Item,decimal,line,total,money} from "@/lib/work";
import {downloadQuote} from "@/lib/quote-pdf";
import type {Lead} from "@/types/domain";

export const input="mt-1 block w-full min-w-0 appearance-none rounded-xl border bg-background px-3 py-3 text-base text-foreground [color-scheme:dark]";
type Callbacks={busy:boolean;lock:(value:boolean)=>void;dirty:(value:boolean)=>void};
export function Visit({lead,job,day,save,busy,lock,dirty}:Callbacks & {lead:Lead;job?:Job;day:string;save:(row:Job)=>void}){
  const [title,setTitle]=useState(job?.title||"Realizacja");
  const [address,setAddress]=useState(job?.address??lead.location??"");
  const [starts,setStart]=useState(job?.starts.slice(0,16)||day+"T09:00");
  const [ends,setEnd]=useState(job?.ends.slice(0,16)||day+"T10:00");
  const [error,setError]=useState("");
  async function commit(state:Job["state"]){
    if(!title.trim()||!starts||!ends||ends<=starts){setError("Podaj nazwę i zakończenie późniejsze od początku.");return;}
    if(state==="cancelled"&&!confirm("Anulować termin i zwolnić godziny w kalendarzu?"))return;
    lock(true);setError("");
    try{
      const table=createClient().from("mpe_jobs");
      const values={title:title.trim(),address:address.trim(),starts,ends};
      const action=job?table.update({...values,state}).eq("id",job.id).eq("state",job.state).eq("starts",job.starts).eq("ends",job.ends):
        table.insert({...values,lead_id:lead.id});
      const {data,error}=await action.select("*").single();
      if(error){setError(error.code==="23P01"?"Termin pokrywa się z innym zleceniem. Zmień godziny.":"Nie udało się zapisać. Odśwież kalendarz i sprawdź termin.");return;}
      dirty(false);save(data);
    }catch{setError("Błąd połączenia. Sprawdź kalendarz przed ponownym zapisem.");}
    finally{lock(false);}
  }
  return <fieldset disabled={busy} onChange={()=>dirty(true)} className="min-w-0 space-y-4 text-sm">
    <label className="block">Nazwa prac<input className={input} value={title} maxLength={120} onChange={e=>setTitle(e.target.value)}/></label>
    <label className="block">Adres realizacji<input className={input} value={address} maxLength={240} onChange={e=>setAddress(e.target.value)}/></label>
    <label className="block">Początek<input type="datetime-local" className={input} value={starts} onChange={e=>{
      const v=e.target.value;
      if(v&&ends&&(ends.slice(0,10)===starts.slice(0,10)))setEnd(v.slice(0,10)+ends.slice(10));
      setStart(v);
    }}/></label>
    <label className="block">Koniec<input type="datetime-local" className={input} value={ends} onChange={e=>setEnd(e.target.value)}/></label>
    <p className="text-muted-foreground">Godziny według czasu w Polsce. Zapis nie wysyła wiadomości do klienta.</p>
    {error&&<p role="alert" className="text-red-300">{error}</p>}
    <Button className="h-12 w-full" onClick={()=>commit(job?.state??"planned")}>Zapisz termin</Button>
    {job&&<div className="flex flex-wrap gap-2"><Button variant="outline" onClick={()=>commit(job.state==="done"?"planned":"done")}>{job.state==="done"?"Przywróć do planu":"Oznacz jako wykonane"}</Button>
      <Button variant="ghost" className="text-red-300" onClick={()=>commit("cancelled")}>Anuluj termin</Button></div>}
  </fieldset>;
}

export function PdfButton({quote}:{quote:Quote}){
  const [error,setError]=useState(false);
  return <><Button onClick={()=>{setError(false);void downloadQuote(quote).catch(()=>setError(true));}}>Pobierz PDF</Button>
    {error&&<p role="alert">Nie udało się pobrać PDF. Sprawdź połączenie i spróbuj ponownie.</p>}</>;
}
const empty=(name="")=>({name,qty:"1",price:"",unit:"szt."});
export function Estimate({lead,source,save,busy,lock,dirty}:Callbacks & {lead:Lead;source?:Quote;save:(row:Quote)=>void}){
  const [customer,setCustomer]=useState((source?.customer||lead.name||"").slice(0,160));
  const [location,setLocation]=useState((source?.location??lead.location??"").slice(0,180));
  const [note,setNote]=useState(source?.note??"");
  const [rows,setRows]=useState(()=>source?.items.map(i=>({...i,qty:String(i.qty/100),price:(i.price/100).toFixed(2)}))??[empty()]);
  const [error,setError]=useState("");
  const [saved,setSaved]=useState<Quote>();
  const items:Item[]=rows.map(r=>({...r,name:r.name.trim(),price:decimal(r.price),qty:decimal(r.qty)}));
  const ok=(i:Item)=>i.qty>0&&i.qty<=10000000&&i.price>=0&&i.price<=100000000;
  const valid=items.every(i=>i.name&&ok(i))&&customer.trim();
  function patch(index:number,change:Partial<typeof rows[number]>){
    dirty(true);setRows(rows.map((row,i)=>i===index?{...row,...change}:row));
  }
  async function submit(){
    if(!valid){setError("Uzupełnij klienta i pozycje. Ilość musi być dodatnia, a ceny nieujemne. Użyj do dwóch miejsc po przecinku.");return;}
    lock(true);setError("");
    try{
      const {data,error}=await createClient().from("mpe_quotes").insert({lead_id:lead.id,customer:customer.trim(),location,items,note}).select("*").single();
      if(error) throw error;
      dirty(false);setSaved(data);save(data);
    }catch{setError("Nie potwierdzono zapisu. Sprawdź historię przed ponowieniem.");}
    finally{lock(false);}
  }
  if(saved)return <div className="rounded-2xl border bg-card p-5 space-y-4">
    <p className="font-semibold text-emerald-400">Zapisano wycenę #{saved.number}</p>
    <p className="text-2xl font-bold">{money(total(saved.items))}</p><PdfButton quote={saved}/>
    <p className="text-sm text-muted-foreground">Dokument znajdziesz również w historii klienta.</p></div>;
  return <fieldset disabled={busy} className="min-w-0 space-y-4 text-sm" onChange={()=>dirty(true)}>
    <label className="block">Klient<input className={input} maxLength={160} value={customer} onChange={e=>setCustomer(e.target.value)}/></label>
    <label className="block">Miejsce realizacji<input className={input} maxLength={180} value={location} onChange={e=>setLocation(e.target.value)}/></label>
    {rows.map((row,i)=><div key={i} className="space-y-3 rounded-xl border bg-card p-3">
      <label className="block">Pozycja {i+1}<input className={input} placeholder="Np. montaż gniazd" list="mpe-services" value={row.name} maxLength={120} onChange={e=>patch(i,{name:e.target.value})}/></label>
      <div className="grid grid-cols-2 gap-3">
        <label>Ilość<input inputMode="decimal" className={input} value={row.qty} onChange={e=>patch(i,{qty:e.target.value})}/></label>
        <label>Jednostka<select className={input} value={row.unit} onChange={e=>patch(i,{unit:e.target.value})}>{["szt.","pkt","m","m²","godz.","kpl.","usł."].map(u=><option key={u}>{u}</option>)}</select></label>
      </div>
      <label className="block">Cena jednostkowa brutto (zł)<input inputMode="decimal" className={input} value={row.price} onChange={e=>patch(i,{price:e.target.value})}/></label>
      <div className="flex items-center justify-between"><strong>{ok(items[i])?money(line(items[i])):"—"}</strong>
      {rows.length>1&&<Button variant="ghost" onClick={()=>{dirty(true);setRows(rows.filter((_,idx)=>idx!==i));}}>Usuń pozycję</Button>}</div>
    </div>)}
    <datalist id="mpe-services">{lead.service_names?.map(s=><option key={s} value={s}/>)}</datalist>
    <Button variant="outline" disabled={rows.length>=60} onClick={()=>{dirty(true);setRows([...rows,empty()]);}}>+ Dodaj pozycję</Button>
    <label className="block">Uwagi widoczne na wycenie<textarea className={input} maxLength={350} value={note} onChange={e=>setNote(e.target.value)}/></label>
    <div className="flex justify-between font-semibold">Razem brutto <span className="text-primary">{items.every(ok)?money(total(items)):"—"}</span></div>
    {error&&<p role="alert" className="text-red-300">{error}</p>}
    <Button className="h-12 w-full" onClick={submit}>{source?"Zapisz jako nową wycenę":"Zapisz wycenę"}</Button>
  </fieldset>;
}

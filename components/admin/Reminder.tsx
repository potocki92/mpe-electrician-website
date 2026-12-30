"use client";
import {useState} from "react";
import {BellPlus} from "lucide-react";
import {Button} from "@/components/ui/button";
import {createClient} from "@/lib/supabase/client";

function local(d:Date) {
  return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);
}

export function Reminder({lead,edit,onSave}:{lead:string;edit?:{id:string;note:string};onSave?:()=>void}) {
  const [open,setOpen]=useState(false);
  const [note,setNote]=useState(edit?.note??"");
  const [when,setWhen]=useState("");
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const evening=new Date();
  evening.setHours(19,0,0,0);
  const morning=new Date();
  morning.setDate(morning.getDate()+1);
  morning.setHours(9,0,0,0);
  function choose(minutes:number){
    const d=new Date();
    if(minutes===10080) d.setDate(d.getDate()+7);
    else d.setMinutes(d.getMinutes()+minutes);
    setWhen(local(d));
  }
  async function save(){
    const due=new Date(when);
    if(!(due.getTime()>Date.now()) || local(due)!==when) return setMessage("Wybierz prawidłowy termin w przyszłości.");
    setBusy(true);
    try {
      const row={due_at:due.toISOString(),note:note.trim()};
      const table=createClient().from("mpe_alerts");
      const action=edit?table.update(row).eq("id",edit.id).eq("kind","reminder").is("done_at",null):table.insert({...row,lead_id:lead});
      const {error}=await action.select("id").single();
      if(error) throw error;
      setMessage("Zapisano • "+due.toLocaleString("pl-PL",{dateStyle:"short",timeStyle:"short"}));
      setOpen(false); setNote(""); onSave?.();
      window.dispatchEvent(new Event("mpe-alerts"));
    } catch {setMessage("Nie udało się zapisać. Spróbuj ponownie.");}
    finally {setBusy(false);}
  }
  return <div className="space-y-2">
    <Button type="button" variant="outline" className={edit?"h-10":"h-12 w-full rounded-xl"} disabled={busy}
      onClick={()=>{setOpen(!open);choose(30);setMessage("");}}>
      <BellPlus/>{open?"Anuluj":edit?"Przełóż":"Ustaw przypomnienie"}
    </Button>
    {open && <fieldset disabled={busy} className="min-w-0 space-y-3 rounded-xl border bg-background p-3 text-sm">
      <div className="flex flex-wrap gap-2">
        {([["Za 30 min",30],["Za godzinę",60],["Za tydzień",10080]] as const).map(([label,n])=>
          <Button type="button" variant="secondary" key={n} onClick={()=>choose(n)}>{label}</Button>)}
        {evening.getTime()>Date.now() && <Button type="button" variant="secondary" onClick={()=>setWhen(local(evening))}>Dziś 19:00</Button>}
        <Button type="button" variant="secondary" onClick={()=>setWhen(local(morning))}>Jutro 9:00</Button>
      </div>
      <label className="block">Data i godzina lokalna<input className="mt-1 block min-w-0 w-full appearance-none rounded-lg border bg-card p-3 text-base [color-scheme:dark]" type="datetime-local" value={when} onChange={e=>setWhen(e.target.value)}/></label>
      <label className="block">Notatka<textarea maxLength={500} className="mt-1 block w-full rounded-lg border bg-card p-3 text-base" placeholder="Np. oddzwoń w sprawie wyceny" value={note} onChange={e=>setNote(e.target.value)}/></label>
      <Button type="button" className="w-full" onClick={save}>{busy?"Zapisywanie…":"Zapisz termin"}</Button>
    </fieldset>}
    {message && <p role="status" className="text-sm">{message}</p>}
  </div>;
}

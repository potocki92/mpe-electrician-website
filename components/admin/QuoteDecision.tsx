"use client";
import {useState} from "react";
import {Button} from "@/components/ui/button";
import {createClient} from "@/lib/supabase/client";
import {decimal, line, money, type Quote} from "@/lib/work";
import {input} from "./WorkForms";

export function QuoteDecision({q,current,changed,lock}:{q:Quote;current?:number;changed:()=>void;lock:(v:boolean)=>void}){
  const [values,set]=useState(()=>q.items.map((_,i)=>{
    const amount=q.item_costs?.[i];
    return amount==null?"":(amount/100).toFixed(2);
  }));
  const [error,setError]=useState("");
  async function save(accept:boolean){
    const costs=values.map(v=>v.trim()?decimal(v):null);
    if(accept&&costs.some(v=>v!==null&&!Number.isSafeInteger(v)))return setError("Podaj koszt w złotych z maksymalnie dwoma miejscami po przecinku.");
    const question=!accept?"Cofnąć przyjęcie wyceny #"+q.number+"?":q.accepted_at?"Zapisać koszty wewnętrzne?":
      "Potwierdzasz przyjęcie wyceny #"+q.number+" przez klienta?"+(current?" Zastąpi przyjętą wycenę #"+current+".":"");
    if(!confirm(question))return;
    lock(true);setError("");
    try{
      const {error}=await createClient().rpc("mpe_quote_decision",{quote:q.id,accept,costs:accept?costs:null});
      if(error)throw error;
      changed();
    }catch{setError("Nie udało się potwierdzić zapisu. Odśwież historię.");}
    finally{lock(false);}
  }
  return <details className="rounded-xl border bg-card p-3">
    <summary className="cursor-pointer font-medium">{q.accepted_at?"✓ Przyjęta • koszty i decyzja":"Potwierdź przyjęcie wyceny"}</summary>
    <p className="my-3 text-xs text-muted-foreground">Opcjonalne koszty całych pozycji w złotych brutto. Widoczne tylko w panelu. Puste pola pomijamy w rankingu.</p>
    {q.items.map((item,i)=><label className="mb-3 block break-words" key={i}>{item.name} · {money(line(item))}
      <input inputMode="decimal" placeholder="Koszt całej pozycji" className={input} value={values[i]} onChange={e=>set(values.map((v,k)=>k===i?e.target.value:v))}/>
    </label>)}
    <div className="flex flex-wrap gap-2"><Button onClick={()=>save(true)}>{q.accepted_at?"Zapisz koszty":"Klient zaakceptował"}</Button>
      {q.accepted_at&&<Button variant="outline" onClick={()=>save(false)}>Cofnij przyjęcie</Button>}</div>
    {error&&<p role="alert">{error}</p>}
  </details>;
}

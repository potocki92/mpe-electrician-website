"use client";
import {useEffect,useState} from "react";
import {createClient} from "@/lib/supabase/client";
import {money} from "@/lib/work";

type Report={
  leads:number;converted:number;offers:number;offered:number;orders:number;won:number;
  months:{month:string;value:number;count:number}[];ranking:{label:string;value:number}[];
};
export function Business({days}:{days:number}){
  const [data,setData]=useState<Report>();
  const [error,setError]=useState(false);
  useEffect(()=>{
    const c=new AbortController();
    void createClient().rpc("mpe_business_summary",{days}).abortSignal(c.signal).then(({data,error})=>{
      if(c.signal.aborted)return;
      if(error||!data)setError(true);else setData(data);
    });
    return ()=>c.abort();
  },[days]);
  if(!data)return <p className="mb-5 text-sm" role="status">{error?"Nie udało się pobrać wyników zleceń. Odśwież raport.":"Pobieranie wyników zleceń…"}</p>;
  const max=Math.max(1,...data.months.map(m=>m.value));
  const stats=[
    ["Przygotowane wyceny",money(data.offered),data.offers+" zgłoszeń • ostatnia wersja w okresie"],
    ["Przyjęte zlecenia",money(data.won),data.orders+" przyjętych w okresie"],
    ["Średnia wartość",data.orders?money(Math.round(data.won/data.orders)):"—","Na przyjęte zlecenie"],
    ["Skuteczność",data.leads?Math.round(data.converted/data.leads*100)+"%":"—",data.converted+" z "+data.leads+" zgłoszeń z okresu ma przyjętą wycenę"],
  ];
  return <section className="mb-7 space-y-4">
    <h2 className="text-xl font-semibold">Wyniki zleceń</h2>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(([label,value,info])=><article key={label} className="space-y-2 rounded-2xl border bg-card p-4">
        <h3 className="text-sm text-muted-foreground">{label}</h3>
        <p className="break-words text-2xl font-bold tabular-nums">{value}</p>
        <p className="text-xs text-muted-foreground">{info}</p>
      </article>)}
    </div>
    <div className="grid gap-3 lg:grid-cols-2">
      <article className="space-y-3 rounded-2xl border bg-card p-5">
        <h3 className="font-semibold">Przyjęte zlecenia • 6 miesięcy</h3>
        {data.months.map(m=><div key={m.month} className="text-sm">
          <div className="flex flex-wrap justify-between gap-1"><span>{m.month} · {m.count} szt.</span><strong>{money(m.value)}</strong></div>
          <div className="mt-1 h-1.5 rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{width:100*m.value/max+"%"}}/></div>
        </div>)}
        <p className="text-xs text-muted-foreground">Ostatni miesiąc nadal trwa. Wartości brutto według daty przyjęcia, niezależnie od płatności.</p>
      </article>
      <article className="space-y-4 rounded-2xl border bg-card p-5">
        <h3 className="font-semibold">Usługi po odjęciu kosztów • {days} dni</h3>
        {!data.ranking.length&&<p className="rounded-xl border border-dashed p-4 text-sm">Otwórz historię zgłoszenia, potwierdź przyjęcie wyceny i uzupełnij koszty pozycji.</p>}
        {data.ranking.map(r=><div key={r.label} className="flex flex-wrap justify-between gap-2 text-sm"><span className="break-all">{r.label}</span><strong className={r.value<0?"text-red-300":"text-emerald-400"}>{money(r.value)}</strong></div>)}
        <p className="text-xs text-muted-foreground">Do pięciu pozycji według sumy różnic między ceną brutto a wpisanym kosztem brutto. Grupujemy jednakowe nazwy. Pomijamy pozycje bez kosztu. Wynik nie uwzględnia podatków ani kosztów stałych.</p>
      </article>
    </div>
  </section>;
}

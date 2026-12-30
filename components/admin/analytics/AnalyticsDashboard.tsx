"use client";

import { AreaChart,Area,BarChart,Bar,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis,Legend } from "recharts";
import { Phone, MessageCircle, ClipboardList, Activity, Users, Inbox, CheckCircle2, ArrowUpRight, ArrowDownRight, Minus, Download, BarChart3, MapPin, Smartphone, Globe2, Briefcase, MousePointerClick } from "lucide-react";
import { Button } from "@/components/ui/button";
import type {AnalyticsSummary,CountDatum} from "@/lib/supabase/analytics-queries";

const number=(n:number)=>n.toLocaleString("pl-PL");
const formatDate=(s:string)=>s.split("-").reverse().join(".");
const tooltipStyle={background:"#18181b",border:"1px solid #3f3f46",borderRadius:12,color:"#f4f4f5"};
const tick={fontSize:11,fill:"#a1a1aa"};
const colors=["bg-yellow-400","bg-orange-400","bg-sky-400","bg-emerald-400","bg-rose-400","bg-zinc-500","bg-violet-400"];
function Stat({label,value,previous,icon:Icon,detail}:{label:string;value:number;previous?:number;icon:typeof Activity;detail:string}){
  const diff=previous===undefined?null:value-previous;
  const delta=previous!==undefined&&previous>0?Math.round((value-previous)/previous*100):null;
  const Trend=diff===null||diff===0?Minus:diff>0?ArrowUpRight:ArrowDownRight;
  return <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-3">
    <div className="flex items-center justify-between gap-2"><p className="text-sm text-muted-foreground">{label}</p><div className="h-9 w-9 flex items-center justify-center rounded-lg bg-primary/10"><Icon className="h-5 w-5 text-primary"/></div></div>
    <p className="text-3xl font-semibold tracking-tight tabular-nums">{number(value)}</p>
    {previous!==undefined&&<p className="text-xs flex items-center flex-wrap gap-1"><Trend className={"h-4 w-4 "+(diff===null||diff===0?"text-muted-foreground":diff>0?"text-emerald-400":"text-amber-400")}/><span className={diff&&diff>0?"text-emerald-400":"text-muted-foreground"}>{delta!==null?(delta>0?"+":"")+delta+"%":number(previous)+" wcześniej"}</span><span className="text-muted-foreground">· poprzedni okres</span></p>}
    <p className="text-xs text-muted-foreground">{detail}</p>
  </div>;
}
function Section({title,subtitle,icon:Icon,children}:{title:string;subtitle?:string;icon?:typeof Activity;children:React.ReactNode}){
  return <section className="rounded-2xl border border-border bg-card p-4 sm:p-5"><div className="flex items-start gap-2 mb-4">{Icon&&<Icon className="h-5 w-5 text-primary mt-0.5 shrink-0"/>}<div><h3 className="font-semibold">{title}</h3>{subtitle&&<p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}</div></div>{children}</section>;
}
function Rank({data,total}:{data:CountDatum[];total?:number}){
  const max=Math.max(1,...data.map(d=>d.value));
  if(!data.length||!data.some(d=>d.value>0))return <div className="rounded-lg border border-dashed border-border py-8 text-center text-xs text-muted-foreground">Brak danych w tym okresie</div>;
  return <div className="space-y-4">{data.map((d,i)=>d.value>0&&<div key={d.label} className="space-y-1.5">
    <div className="flex justify-between gap-3 text-sm"><span className="break-words min-w-0">{d.label}</span><span className="shrink-0 tabular-nums font-medium">{number(d.value)}{total&&total>0?<span className="text-xs text-muted-foreground"> · {Math.round(d.value/total*100)}%</span>:null}</span></div>
    <div className="h-1.5 rounded-full bg-muted overflow-hidden"><div className={"h-full rounded-full "+colors[i%colors.length]} style={{width:Math.max(0,Math.min(100,d.value/(total||max)*100))+"%"}}/></div>
  </div>)}</div>;
}

export function AnalyticsDashboard({summary}:{summary:AnalyticsSummary}){
  const {metrics,previous,period,statusSplit,contact}=summary;
  const abandoned=contact.scope+contact.details+contact.contact;
  const settled=abandoned+contact.completed;
  const completed=statusSplit.find(x=>x.label==="Zakończone")?.value||0;
  const completion=metrics.leads?Math.round(completed/metrics.leads*100):0;
  const exportCsv=()=>{
    const rows=[["Data","Odsłony","Sesje z odsłoną","Zgłoszenia"],...summary.series.map(d=>[d.date,d.views,d.sessions,d.leads])];
    const blob=new Blob(["\uFEFF"+rows.map(r=>r.join(";")).join("\n")],{type:"text/csv;charset=utf-8"});
    const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="mpe-analityka-"+period.start+"_"+period.end+".csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  return <div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><p className="text-sm font-medium">{formatDate(period.start)} – {formatDate(period.end)}</p><p className="text-xs text-muted-foreground mt-1">Porównanie: {formatDate(period.previousStart)} – {formatDate(period.previousEnd)} · czas Polski · poprzedni okres uwzględnia tę samą część ostatniego dnia</p></div>
      <Button variant="outline" size="sm" onClick={exportCsv} disabled={summary.truncated}><Download className="h-4 w-4 mr-2"/>Eksport CSV</Button>
    </div>
    <p className="text-xs text-muted-foreground">Porównanie ruchu może być niejednorodne: starsze odsłony były zliczane tylko raz na podstronę w sesji. Zgłoszenia są nadal liczone z bazy.</p>
    <p className="text-xs text-muted-foreground">Ostatnia aktualizacja: {new Date(period.refreshedAt).toLocaleString("pl-PL",{timeZone:"Europe/Warsaw",dateStyle:"short",timeStyle:"short"})}</p>
    {summary.truncated&&<p role="alert" className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-300">Przekroczono limit odczytu. Wartości są niepełne — wybierz krótszy okres.</p>}
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
      <Stat label="Odsłony" value={metrics.pageViews} previous={previous.pageViews} icon={Activity} detail="Zarejestrowane odsłony publicznej strony"/>
      <Stat label="Sesje" value={metrics.sessions} previous={previous.sessions} icon={Users} detail="Sesje z odsłoną, nie osoby"/>
      <Stat label="Zgłoszenia" value={metrics.leads} previous={previous.leads} icon={Inbox} detail="Rzeczywiste wpisy w bazie, bez kosza"/>
      <Stat label="Zakończone" value={completed} icon={CheckCircle2} detail={metrics.leads?completion+"% zgłoszeń z okresu ma obecnie status zakończony":"Brak zgłoszeń w okresie"}/>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] gap-4">
      <Section title="Ruch na stronie" subtitle="Odsłony i unikalne sesje dziennie" icon={Activity}>
        <div className="h-72 w-full min-w-0"><ResponsiveContainer width="100%" height="100%"><AreaChart data={summary.series} margin={{top:8,right:8,left:-20,bottom:0}}>
          <defs><linearGradient id="views-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#eab308" stopOpacity={0.3}/><stop offset="100%" stopColor="#eab308" stopOpacity={0.02}/></linearGradient></defs>
          <CartesianGrid vertical={false} stroke="#ffffff0e" strokeDasharray="3 3"/><XAxis dataKey="label" tick={tick} minTickGap={18}/><YAxis tick={tick} allowDecimals={false}/><Tooltip contentStyle={tooltipStyle} labelFormatter={(value)=>"Data: "+value}/><Legend wrapperStyle={{fontSize:12}}/>
          <Area dataKey="views" name="Odsłony" type="monotone" stroke="#eab308" fill="url(#views-fill)" strokeWidth={2}/><Area dataKey="sessions" name="Sesje" type="monotone" stroke="#38bdf8" fill="transparent" strokeWidth={2}/>
        </AreaChart></ResponsiveContainer></div>
      </Section>
      <Section title="Obsługa zgłoszeń" subtitle="Aktualny status zgłoszeń z wybranego okresu" icon={Inbox}>
        <div className="flex items-end gap-3 mb-5"><p className="text-4xl font-semibold tabular-nums">{metrics.leads?completion+"%":"—"}</p><p className="text-xs text-muted-foreground mb-1">zakończonych</p></div>
        <div className="h-3 flex overflow-hidden rounded-full bg-muted mb-5">{metrics.leads>0&&statusSplit.map((d,i)=><div aria-label={d.label+" "+d.value} key={d.label} className={colors[i%colors.length]} style={{width:d.value/metrics.leads*100+"%"}}/>)}</div>
        <Rank data={statusSplit} total={metrics.leads}/>
        <p className="text-xs text-muted-foreground mt-4">{summary.totalTrashed} z okresu w koszu (wyłączone z metryk).</p>
      </Section>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Section title="Nowe zapytania według dnia" subtitle="Dane z bazy zgłoszeń, nie zdarzenia formularza" icon={BarChart3}>
        <div className="h-64 min-w-0"><ResponsiveContainer width="100%" height="100%"><BarChart data={summary.series} margin={{top:8,right:8,left:-20,bottom:0}}><CartesianGrid vertical={false} stroke="#ffffff0e" strokeDasharray="3 3"/><XAxis dataKey="label" tick={tick} minTickGap={18}/><YAxis allowDecimals={false} tick={tick}/><Tooltip contentStyle={tooltipStyle} cursor={{fill:"#ffffff08"}}/><Bar dataKey="leads" name="Zgłoszenia" fill="#22c55e" radius={[4,4,0,0]} maxBarSize={24}/></BarChart></ResponsiveContainer></div>
      </Section>
      <Section title="Kontakt bez formularza" subtitle="Kliknięcia po wyrażeniu zgody na analitykę" icon={Phone}>
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Telefon" icon={Phone} value={contact.phone} detail="Kliknięcia numeru"/>
          <Stat label="WhatsApp" icon={MessageCircle} value={contact.whatsapp} detail="Kliknięcia czatu"/>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Kliknięcie nie potwierdza połączenia ani wysłania wiadomości. Kolejne kliknięcia liczymy osobno.</p>
      </Section>
      <Section title="Formularz wyceny" subtitle="Próby rozpoczęte w wybranym okresie za zgodą na analitykę" icon={ClipboardList}>
        <div className="grid grid-cols-2 gap-2">
          {([["Rozpoczęte",contact.started],["W toku",contact.active],["Wysłane",contact.completed],["Porzucone",abandoned]] as const).map(([label,value])=>
            <div key={label} className="rounded-xl bg-muted/50 p-3"><p className="text-xs text-muted-foreground">{label}</p><p className="text-xl font-semibold tabular-nums">{number(value)}</p></div>)}
        </div>
        <p className="my-4 text-sm">Odsetek porzuceń <strong className="text-primary">{settled?Math.round(abandoned/settled*100)+"%":"—"}</strong> · bez prób w toku</p>
        <h4 className="mb-3 text-sm font-medium">Najdalszy krok w porzuconych próbach</h4>
        <Rank data={[{label:"1. Zakres prac",value:contact.scope},{label:"2. Szczegóły zlecenia",value:contact.details},{label:"3. Dane kontaktowe",value:contact.contact}]} total={abandoned}/>
        <p className="mt-4 text-xs text-muted-foreground">Po 30 minutach bez aktywności próbę bez potwierdzenia wysłania uznajemy za porzuconą. Pomiar obejmuje tylko zdarzenia od wdrożenia.</p>
      </Section>
      <Section title="Aktywność odwiedzających" subtitle="Niezależne liczniki, nie lejek osób." icon={MousePointerClick}><Rank data={summary.actions}/><p className="mt-4 text-xs text-muted-foreground">Ruch zależy od zgody analitycznej. Starsze dane zebrano inną metodą (odsłona raz na stronę w sesji); historyczne próby formularza mogą być niepełne. Zgłoszenia pochodzą bezpośrednio z bazy.</p></Section>
      <Section title="Najczęściej wybierane usługi" subtitle="Liczba zgłoszeń z daną usługą; klient może wybrać kilka." icon={Briefcase}><Rank data={summary.services}/></Section>
      <Section title="Miejscowości klientów" subtitle="Podane przez klientów w formularzu." icon={MapPin}><Rank data={summary.locations}/></Section>
      <Section title="Urządzenia" subtitle="Szerokość ekranu podczas odsłony" icon={Smartphone}><Rank data={summary.deviceSplit} total={metrics.pageViews}/><div className="mt-6 border-t border-border pt-4"><h4 className="text-sm font-medium mb-3">Typ klienta</h4><Rank data={summary.clientTypes} total={metrics.leads}/></div></Section>
      <Section title="Odwiedzane podstrony" icon={BarChart3}><Rank data={summary.topPages}/></Section>
      <Section title="Kraje zarejestrowanych odsłon" icon={Globe2}><Rank data={summary.countries} total={metrics.pageViews}/></Section>
      <Section title="Miasta zarejestrowanych odsłon" subtitle="Nieznane, gdy dane geograficzne nie są dostępne." icon={MapPin}><Rank data={summary.cities} total={metrics.pageViews}/></Section>
    </div>
  </div>;
}


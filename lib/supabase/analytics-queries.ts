import { createClient } from "./client";

interface AnalyticsRow { id:string;event_type:string;page:string|null;device:string|null;country:string|null;city:string|null;region:string|null;session_id:string|null;created_at:string; }
interface LeadRow { id:string;created_at:string;status:string|null;deleted_at:string|null;service_type:string[];location:string|null;client_type:string|null; }
export interface CountDatum {label:string;value:number;}
interface Totals {pageViews:number;sessions:number;leads:number;totalEvents:number;}
export interface AnalyticsSummary {
  metrics:Totals;
  previous:Totals;
  period:{start:string;end:string;previousStart:string;previousEnd:string};
  series:{date:string;label:string;views:number;leads:number;sessions:number}[];
  deviceSplit:CountDatum[];
  topPages:CountDatum[];
  countries:CountDatum[];
  cities:CountDatum[];
  services:CountDatum[];
  locations:CountDatum[];
  clientTypes:CountDatum[];
  statusSplit:CountDatum[];
  actions:CountDatum[];
  totalTrashed:number;
  truncated:boolean;
}
const timezone="Europe/Warsaw";
const dateFormatter=new Intl.DateTimeFormat("en-CA",{timeZone:timezone,year:"numeric",month:"2-digit",day:"2-digit"});
const dateKey=(date:string|Date)=>{const p=dateFormatter.formatToParts(new Date(date));const part=(t:string)=>p.find(x=>x.type===t)?.value;return part("year")+"-"+part("month")+"-"+part("day");};
const shift=(day:string,n:number)=>{const d=new Date(day+"T12:00:00Z");d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
// At UTC midnight Warsaw is UTC+1 or UTC+2; its DST transition is later in the day.
const midnight=(day:string)=>{
  const d=new Date(day+"T00:00:00Z");
  const parts=new Intl.DateTimeFormat("en-GB",{timeZone:timezone,hour:"2-digit",hourCycle:"h23"}).formatToParts(d);
  return new Date(d.getTime()-Number(parts.find(p=>p.type==="hour")?.value||0)*3600000).toISOString();
};
const keyLabel=(key:string)=>key.slice(8,10)+"."+key.slice(5,7);
const tally=(values:(string|null|undefined)[],limit=10):CountDatum[]=>{
  const counts=new Map<string,number>();
  for(const raw of values){const label=raw?.trim()&&raw.trim().toLowerCase()!=="unknown"?raw.trim():"Nieznane";counts.set(label,(counts.get(label)||0)+1);}
  return Array.from(counts.entries(),([label,value])=>({label,value})).sort((a,b)=>b.value-a.value||a.label.localeCompare(b.label,"pl")).slice(0,limit);
};
const publicEvent=(row:AnalyticsRow)=>row.event_type!=="admin_auth"&&!(row.page==="/admin"||row.page?.startsWith("/admin/"));
const sessionCount=(rows:AnalyticsRow[])=>new Set(rows.filter(r=>r.event_type==="page_view"&&r.session_id&&r.session_id!=="anonymous").map(r=>r.session_id)).size;
const total=(events:AnalyticsRow[],leads:LeadRow[]):Totals=>({pageViews:events.filter(e=>e.event_type==="page_view").length,sessions:sessionCount(events),leads:leads.length,totalEvents:events.length});
const statusNames:Record<string,string>={new:"Nowe",contacted:"W kontakcie",completed:"Zakończone",archived:"Archiwum"};

export async function getAnalyticsSummary(days=30):Promise<AnalyticsSummary>{
  if(![7,30,90].includes(days))throw new Error("Invalid range");
  const supabase=createClient();
  const today=dateKey(new Date());
  const startDay=shift(today,1-days);
  const endDay=shift(today,1);
  const prevStartDay=shift(startDay,-days);
  const start=midnight(startDay),end=midnight(endDay),prevStart=midnight(prevStartDay);
  // Stable pagination avoids Supabase's default 1000-row response cap.
  // Flag if a very large dataset is only a sample instead of showing falsely exact figures.
  const MAX=20000, BATCH=500;
  async function fetchEvents(){
    const rows:AnalyticsRow[]=[];let truncated=false;
    for(let offset=0;offset<MAX;offset+=BATCH){
      const {data,error,count}=await supabase.from("analytics_events").select("id,event_type,page,device,country,city,region,session_id,created_at",offset===0?{count:"exact"}:{})
        .gte("created_at",prevStart).lt("created_at",end).order("created_at",{ascending:false}).order("id").range(offset,offset+BATCH-1);
      if(error)throw error;
      if(offset===0)truncated=(count??0)>MAX;
      rows.push(...(data??[]) as AnalyticsRow[]);if((data??[]).length<BATCH)break;
    }
    return {rows:rows.filter(publicEvent),truncated};
  }
  async function fetchLeads(){
    const rows:LeadRow[]=[];let truncated=false;
    for(let offset=0;offset<MAX;offset+=BATCH){
      const {data,error,count}=await supabase.from("leads").select("id,created_at,status,deleted_at,service_type,location,client_type",offset===0?{count:"exact"}:{})
        .gte("created_at",prevStart).lt("created_at",end).order("created_at",{ascending:false}).order("id").range(offset,offset+BATCH-1);
      if(error)throw error;
      if(offset===0)truncated=(count??0)>MAX;
      rows.push(...(data??[]) as LeadRow[]);if((data??[]).length<BATCH)break;
    }
    return {rows,truncated};
  }
  const [eventResult,leadResult,catalog]=await Promise.all([fetchEvents(),fetchLeads(),supabase.from("services").select("id,title")]);
  if(catalog.error)throw catalog.error;
  const serviceNames=new Map<string,string>((catalog.data??[]).map(r=>[r.id,r.title]));
  const events=eventResult.rows.filter(r=>Date.parse(r.created_at)>=Date.parse(start));
  const previousEvents=eventResult.rows.filter(r=>Date.parse(r.created_at)<Date.parse(start));
  const leads=leadResult.rows.filter(r=>!r.deleted_at&&Date.parse(r.created_at)>=Date.parse(start));
  const previousLeads=leadResult.rows.filter(r=>!r.deleted_at&&Date.parse(r.created_at)<Date.parse(start));
  const pageViews=events.filter(r=>r.event_type==="page_view");
  const dayMap=new Map<string,{views:number;leads:number;sessions:Set<string>}>();
  for(let i=0;i<days;i++)dayMap.set(shift(startDay,i),{views:0,leads:0,sessions:new Set()});
  for(const row of pageViews){const day=dayMap.get(dateKey(row.created_at));if(day){day.views++;if(row.session_id&&row.session_id!=="anonymous")day.sessions.add(row.session_id);}}
  for(const row of leads){const day=dayMap.get(dateKey(row.created_at));if(day)day.leads++;}
  const countEvent=(event:string)=>events.filter(e=>e.event_type===event).length;
  return {
    metrics:total(events,leads),previous:total(previousEvents,previousLeads),
    period:{start:startDay,end:today,previousStart:prevStartDay,previousEnd:shift(startDay,-1)},
    series:Array.from(dayMap,([date,v])=>({date,label:keyLabel(date),views:v.views,leads:v.leads,sessions:v.sessions.size})),
    deviceSplit:tally(pageViews.map(r=>r.device==="mobile"?"Telefon":r.device==="desktop"?"Komputer":r.device)),
    topPages:tally(pageViews.map(r=>r.page==="/"?"Strona główna":r.page)),
    countries:tally(pageViews.map(r=>r.country)),
    cities:tally(pageViews.map(r=>r.city)),
    services:tally(leads.flatMap(r=>(r.service_type??[]).map(id=>serviceNames.get(id)??"Usługa nieaktywna / nieznana"))),
    locations:tally(leads.map(r=>r.location)),
    clientTypes:tally(leads.map(r=>r.client_type==="private"?"Klient indywidualny":r.client_type==="business"?"Firma":r.client_type)),
    statusSplit:Object.entries(statusNames).map(([key,label])=>({label,value:leads.filter(l=>l.status===key).length})),
    actions:[{label:"Odsłony",value:pageViews.length},{label:"Kliknięcia CTA",value:countEvent("cta_click")},{label:"Próby wysłania formularza",value:countEvent("form_submit")},{label:"Zgłoszenia zapisane w bazie",value:leads.length}],
    totalTrashed:leadResult.rows.filter(r=>!!r.deleted_at&&Date.parse(r.created_at)>=Date.parse(start)).length,
    truncated:eventResult.truncated||leadResult.truncated,
  };
}

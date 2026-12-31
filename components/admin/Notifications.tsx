"use client";
import {useCallback,useEffect,useState} from "react";
import {Bell,Check,ChevronRight,Clock3} from "lucide-react";
import {createClient} from "@/lib/supabase/client";
import {Button} from "@/components/ui/button";
import {AdminDrawer} from "./AdminDrawer";
import {Reminder} from "./Reminder";
import {PushSettings} from "./PushSettings";

type AlertRow={id:string;lead_id:string;order_id:string|null;kind:"lead"|"reminder"|"payment";note:string;due_at:string;read_at:string|null;done_at:string|null;leads:{name:string}};
const tabs=["Bieżące","Plan","Historia","Ustawienia"];
export function Notifications({refresh}:{refresh:()=>void}){
  const [loaded,setLoaded]=useState(false);
  const [rows,setRows]=useState<AlertRow[]>([]);
  const [open,setOpen]=useState(false);
  const [tab,setTab]=useState(0);
  const [error,setError]=useState("");
  const [now,setNow]=useState(Date.now);
  const [busy,setBusy]=useState(false);
  const load=useCallback(async()=>{
    const db=createClient();
    const list:AlertRow[]=[];
    for(let start=0;;start+=250){
      const {data,error}=await db.from("mpe_alerts")
        .select("id,lead_id,order_id,kind,note,due_at,read_at,done_at,leads(name,deleted_at)")
        .is("leads.deleted_at",null).order("due_at",{ascending:false}).order("id").range(start,start+249);
      if(error){setError("Nie udało się odświeżyć powiadomień.");return;}
      list.push(...(data as unknown as AlertRow[]).filter(r=>r.kind==="payment"||r.leads));
      if(data.length<250) break;
    }
    setLoaded(true);setRows(list);setNow(Date.now());setError("");
  },[]);
  useEffect(()=>{
    const db=createClient();
    const id=new URLSearchParams(location.search).get("alert");
    if(id && /^[a-f0-9-]{36}$/i.test(id)){
      void db.from("mpe_alerts").update({read_at:new Date().toISOString()}).eq("id",id).lte("due_at",new Date().toISOString()).select("order_id").maybeSingle().then(({data})=>{
        if(data?.order_id)location.replace("/admin/finanse?order="+data.order_id);
        else void load();
      });
    }
    const channel=db.channel("mpe-alert-center").on("postgres_changes",{schema:"public",table:"mpe_alerts",event:"*"},event=>{
      void load();
      if(event.eventType==="INSERT" && event.new.kind==="lead") refresh();
    }).subscribe();
    void load();
    const poll=window.setInterval(()=>{if(!document.hidden) void load();},60000);
    const clock=window.setInterval(()=>setNow(Date.now()),10000);
    window.addEventListener("focus",load);
    window.addEventListener("mpe-alerts",load);
    return ()=>{
      window.clearInterval(poll);window.clearInterval(clock);void db.removeChannel(channel);
      window.removeEventListener("focus",load);window.removeEventListener("mpe-alerts",load);
    };
  },[load,refresh]);
  useEffect(()=>{
    async function syncBadge(){
      const icons=navigator as Navigator & {setAppBadge?:(count:number)=>Promise<void>;clearAppBadge?:()=>Promise<void>};
      if(!icons.setAppBadge || !icons.clearAppBadge || !("Notification" in window) || Notification.permission!=="granted") return;
      const count=rows.filter(r=>!r.done_at&&!r.read_at&&Date.parse(r.due_at)<=Date.now()).length;
      if(count) await icons.setAppBadge(count);
      else await icons.clearAppBadge();
    }
    const update=()=>{void syncBadge().catch(()=>{});};
    if(loaded && !error) update();
    window.addEventListener("mpe-push-enabled",update);
    return ()=>window.removeEventListener("mpe-push-enabled",update);
  },[rows,loaded,error,now]);
  const due=(r:AlertRow)=>Date.parse(r.due_at)<=now;
  const unread=rows.filter(r=>!r.done_at&&!r.read_at&&due(r));
  const visible=tab===0?rows.filter(r=>due(r)&&!r.done_at&&(r.kind==="reminder"||!r.read_at)):
    tab===1?rows.filter(r=>!due(r)&&!r.done_at).reverse():rows.filter(r=>r.done_at||r.read_at);
  async function mark(row:AlertRow,done=false,go=false){
    setBusy(true);
    const time=new Date().toISOString();
    const {error}=await createClient().from("mpe_alerts").update(done?{done_at:time,read_at:time}:{read_at:time}).eq("id",row.id).select("id").single();
    setBusy(false);
    if(error){setError("Nie udało się zapisać zmiany.");return;}
    if(go) location.assign(row.order_id?"/admin/finanse?order="+row.order_id:"/admin?lead="+row.lead_id);
    else await load();
  }
  return <>
    <Button className="relative size-11 rounded-xl" variant="outline" aria-label={"Powiadomienia, nieprzeczytane "+unread.length}
      onClick={()=>{setOpen(true);setTab(0);void load();}}>
      <Bell/>{unread.length>0 && <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-primary px-1 text-xs font-bold leading-5 text-black">{unread.length}</span>}
    </Button>
    <AdminDrawer open={open} title="Powiadomienia" description="Zgłoszenia i terminy kontaktu" onClose={()=>setOpen(false)} scrollKey={String(tab)} busy={busy}>
      <div className="mb-5 grid grid-cols-2 gap-1 rounded-xl bg-muted p-1 sm:grid-cols-4">
        {tabs.map((t,i)=><button key={t} aria-pressed={i===tab} onClick={()=>setTab(i)} className={"min-h-10 rounded-lg text-sm "+(i===tab?"bg-card font-semibold text-primary shadow":"text-muted-foreground")}>{t}</button>)}
      </div>
      {error && <p role="alert" className="mb-4 text-red-300">{error} <button className="underline" onClick={load}>Ponów</button></p>}
      {tab===3?<PushSettings/>:<div className="space-y-3">
        {!visible.length && !error && <p className="py-10 text-center text-sm text-muted-foreground">{["Wszystko na bieżąco","Brak zaplanowanych przypomnień","Historia jest pusta"][tab]}</p>}
        {visible.map(r=><article key={r.id} className="space-y-3 rounded-2xl border bg-card p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-primary"><Clock3 size={15}/>{r.kind==="payment"?(r.done_at?"Zamknięte przypomnienie":"Zaległa płatność"):r.kind==="lead"?"Nowe zgłoszenie":r.done_at?"Wykonano":due(r)?"Termin minął":"Przypomnienie"}
            <time className="ml-auto font-normal text-muted-foreground">{new Date(r.due_at).toLocaleString("pl-PL",{dateStyle:"short",timeStyle:"short"})}</time>
          </div>
          <button className="flex min-h-10 w-full items-center justify-between text-left font-semibold" disabled={busy} onClick={()=>due(r)?mark(r,false,true):location.assign("/admin?lead="+r.lead_id)}>
            <span className="break-all">{r.kind==="payment"?"Otwórz rozliczenie":r.leads?.name}</span><ChevronRight className="shrink-0"/>
          </button>
          {r.note && <p className="whitespace-pre-wrap break-words text-sm">{r.note}</p>}
          {!r.read_at && due(r) && <Button variant="ghost" disabled={busy} onClick={()=>mark(r)}><Check/>Oznacz jako przeczytane</Button>}
          {r.kind==="reminder" && !r.done_at && <div className="space-y-2">
            <Button disabled={busy} onClick={()=>mark(r,true)}><Check/>Wykonane</Button>
            <Reminder lead={r.lead_id} edit={r} onSave={()=>setTab(1)}/>
          </div>}
        </article>)}
      </div>}
    </AdminDrawer>
  </>;
}

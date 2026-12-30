"use client";
import {useEffect,useState} from "react";
import {Button} from "@/components/ui/button";
import {createClient} from "@/lib/supabase/client";

type Device={endpoint:string;leads:boolean;reminders:boolean};
export function PushSettings(){
  const [device,setDevice]=useState<Device|null>(null);
  const [busy,setBusy]=useState(true);
  const [error,setError]=useState("");
  const [support,setSupport]=useState(false);
  useEffect(()=>{
    if(!("serviceWorker" in navigator && "PushManager" in window && "Notification" in window)) return;
    setSupport(true);
    void (async()=>{
      try{
        const reg=await navigator.serviceWorker.getRegistration("/admin");
        const sub=await reg?.pushManager.getSubscription();
        if(!sub) return;
        const {data,error}=await createClient().from("mpe_devices").select("endpoint,leads,reminders").eq("endpoint",sub.endpoint).maybeSingle();
        if(error) throw error;
        setDevice(data);
      }catch{setError("Nie udało się odczytać ustawień.");}
      finally{setBusy(false);}
    })();
  },[]);
  async function change(action:"enable"|"disable"|"leads"|"reminders"){
    setBusy(true);setError("");
    try{
      const db=createClient();
      const devices=db.from("mpe_devices");
      if(action==="enable"){
        if(await Notification.requestPermission()!=="granted"){
          setError("Zezwól na powiadomienia MPE Admin w ustawieniach urządzenia.");return;
        }
        const {data}=await db.from("mpe_push_config").select("pub").single();
        if(!data?.pub) throw Error();
        await navigator.serviceWorker.register("/mpe-sw.js",{scope:"/admin"});
        const reg=await navigator.serviceWorker.ready;
        const key=Uint8Array.from(atob(data.pub.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
        const sub=await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
        if(!["web.push.apple.com","fcm.googleapis.com","updates.push.services.mozilla.com"].includes(new URL(sub.endpoint).hostname)){
          await sub.unsubscribe();setError("Ta usługa push nie jest obsługiwana. Użyj Safari, Chrome lub Firefox.");return;
        }
        const {data:row,error}=await devices.upsert({endpoint:sub.endpoint,keys:sub.toJSON().keys,leads:true,reminders:true}).select("endpoint,leads,reminders").single();
        if(error) throw error;
        setDevice(row);
      } else if(device){
        if(action==="disable"){
          const {error}=await devices.delete().eq("endpoint",device.endpoint);
          if(error) throw error;
          setDevice(null);
          const reg=await navigator.serviceWorker.getRegistration("/admin");
          await (await reg?.pushManager.getSubscription())?.unsubscribe();
        }else{
          const {data,error}=await devices.update({[action]:!device[action]}).eq("endpoint",device.endpoint).select("endpoint,leads,reminders").single();
          if(error) throw error;
          setDevice(data);
        }
      }
    } catch {setError("Nie udało się zmienić ustawień. Sprawdź połączenie i uprawnienia.");}
    finally{setBusy(false);}
  }
  return <section className="space-y-3 rounded-2xl border bg-card p-4 text-sm">
    <h3 className="font-semibold">Powiadomienia na tym urządzeniu</h3>
    {!device && <p className="text-muted-foreground">Na iPhonie otwórz panel w Safari, wybierz Udostępnij → Dodaj do ekranu początkowego. Uruchom MPE Admin z ikony i wróć do dzwonka.</p>}
    {support && !device && <Button disabled={busy} onClick={()=>change("enable")}>Włącz powiadomienia</Button>}
    {!support && <p>W tym widoku dostępne są tylko powiadomienia w panelu.</p>}
    {device && <>
      {(["leads","reminders"] as const).map(k=><label key={k} className="flex min-h-10 items-center justify-between">{k==="leads"?"Nowe zgłoszenia":"Przypomnienia"}<input type="checkbox" className="size-5 accent-primary" checked={device[k]} disabled={busy} onChange={()=>change(k)}/></label>)}
      <p className="text-xs text-muted-foreground">Powiadomienia pozostają aktywne po wylogowaniu. Na ekranie blokady ukrywamy dane klientów.</p>
      <Button variant="outline" onClick={()=>change("disable")} disabled={busy}>Wyłącz na tym urządzeniu</Button>
    </>}
    {error && <p role="alert" className="text-red-300">{error}</p>}
  </section>;
}

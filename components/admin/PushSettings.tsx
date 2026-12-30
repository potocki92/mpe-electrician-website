"use client";
import {useEffect,useState} from "react";
import {Button} from "@/components/ui/button";
import {createClient} from "@/lib/supabase/client";

type Device={endpoint:string;leads:boolean;reminders:boolean};
type Setup={reg:ServiceWorkerRegistration;key:ArrayBuffer;sub:PushSubscription|null};
export function PushSettings({compact=false}:{compact?:boolean}){
  const [device,setDevice]=useState<Device|null>(null);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [message,setMessage]=useState("");
  const [standalone,setStandalone]=useState(false);
  const [support,setSupport]=useState(false);
  const [setup,setSetup]=useState<Setup|null>(null);
  const [revision,reload]=useState(0);
  useEffect(()=>{
    const installed=window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((navigator as Navigator & {standalone?:boolean}).standalone);
    setStandalone(installed);
    if((compact&&!installed)||!("serviceWorker" in navigator && "PushManager" in window && "Notification" in window)) return;
    setSupport(true);
    let cancel=false;
    const retry=()=>reload(r=>r+1);
    window.addEventListener("mpe-device-change",retry);
    const timer=setTimeout(()=>{if(!cancel) setError("Nie udało się przygotować powiadomień. Spróbuj ponownie.");},15000);
    void (async()=>{
      try{
        const db=createClient();
        const {data}=await db.from("mpe_push_config").select("pub").single();
        if(!data?.pub) throw Error();
        const key=Uint8Array.from(atob(data.pub.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
        await navigator.serviceWorker.register("/mpe-sw.js",{scope:"/admin",updateViaCache:"none"});
        const reg=await navigator.serviceWorker.ready;
        const sub=await reg.pushManager.getSubscription();
        let row:Device|null=null;
        if(sub && Notification.permission==="granted"){
          const {data,error}=await db.from("mpe_devices").select("endpoint,leads,reminders").eq("endpoint",sub.endpoint).maybeSingle();
          if(error) throw error;
          row=data;
        }
        if(!cancel){setSetup({reg,key:key.buffer as ArrayBuffer,sub});setDevice(row);setError("");}
      }catch{if(!cancel)setError("Nie udało się odczytać ustawień powiadomień.");}
      finally{clearTimeout(timer);}
    })();
    return ()=>{cancel=true;clearTimeout(timer);window.removeEventListener("mpe-device-change",retry);};
  },[compact,revision]);

  async function change(action:"enable"|"disable"|"leads"|"reminders"|"test"){
    if(!setup) return;
    setBusy(true);setError("");setMessage("");
    let stage="Nie udało się zmienić ustawień.";
    try{
      const db=createClient();
      const devices=db.from("mpe_devices");
      if(action==="enable"){
        if(Notification.permission!=="granted" && await Notification.requestPermission()!=="granted"){
          setError("W ustawieniach telefonu wybierz Powiadomienia → MPE Admin i zezwól na powiadomienia oraz plakietki.");return;
        }
        stage="Nie udało się połączyć z usługą push. Dotknij ponownie przycisku włączania.";
        const sub=setup.sub || await setup.reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:setup.key});
        if(!["web.push.apple.com","fcm.googleapis.com","updates.push.services.mozilla.com"].includes(new URL(sub.endpoint).hostname)){
          await sub.unsubscribe();setError("Ta usługa push nie jest obsługiwana. Użyj Safari, Chrome lub Firefox.");return;
        }
        stage="Nie udało się zapisać urządzenia w MPE. Zaloguj się ponownie i spróbuj jeszcze raz.";
        const {data:row,error}=await devices.upsert({endpoint:sub.endpoint,keys:sub.toJSON().keys,leads:true,reminders:true}).select("endpoint,leads,reminders").single();
        if(error) throw error;
        setDevice(row);
        setMessage('Powiadomienia włączone. Wyślij test, aby sprawdzić odbiór.');
        setSetup({...setup,sub});
        window.dispatchEvent(new Event("mpe-push-enabled"));
      } else if(device){
        if(action==="test"){
          stage="Nie udało się wysłać testu. Sprawdź połączenie.";
          const {data,error}=await db.functions.invoke("mpe-push",{body:{endpoint:device.endpoint}});
          if(error) throw error;
          if(data?.status>=200 && data.status<300) setMessage("Usługa push przyjęła test. Sprawdź centrum powiadomień.");
          else setError("Test nie został przyjęty (kod "+data?.status+"). Wyłącz i ponownie włącz powiadomienia.");
          return;
        }
        if(action==="disable"){
          const {error}=await devices.delete().eq("endpoint",device.endpoint);
          if(error) throw error;
          setDevice(null);
          await setup.sub?.unsubscribe();
          setSetup({...setup,sub:null});
        }else{
          const {data,error}=await devices.update({[action]:!device[action]}).eq("endpoint",device.endpoint).select("endpoint,leads,reminders").single();
          if(error) throw error;
          setDevice(data);
        }
      }
      window.dispatchEvent(new Event("mpe-device-change"));
    } catch {setError(stage);}
    finally{setBusy(false);}
  }
  if(compact && (!standalone || (device?.leads && !message) || (!setup && support && !error))) return null;
  return <section className="space-y-3 rounded-2xl border border-primary/30 bg-card p-4 text-sm">
    <h3 className="font-semibold">{device?"Urządzenie połączone":"Powiadomienia na tym urządzeniu"}</h3>
    {!device && !standalone && <p className="text-muted-foreground">Na iPhonie otwórz panel w Safari, wybierz Udostępnij → Dodaj do ekranu początkowego. Uruchom MPE Admin z ikony.</p>}
    {support && !device && setup && <>
      <p className="text-muted-foreground">Włącz powiadomienia, żeby otrzymywać zgłoszenia i widzieć licznik na ikonie.</p>
      <Button disabled={busy} onClick={()=>change("enable")}>{busy?"Łączenie…":"Włącz powiadomienia"}</Button>
    </>}
    {!support && <p>W tym widoku dostępne są tylko powiadomienia w panelu.</p>}
    {device && <>
      {(["leads","reminders"] as const).map(k=><label key={k} className="flex min-h-10 items-center justify-between">{k==="leads"?"Nowe zgłoszenia":"Przypomnienia"}<input type="checkbox" className="size-5 accent-primary" checked={device[k]} disabled={busy} onChange={()=>change(k)}/></label>)}
      <p className="text-xs text-muted-foreground">Powiadomienia pozostają aktywne po wylogowaniu. Na ekranie blokady ukrywamy dane klientów.</p>
      <div className="flex flex-wrap gap-2">
        <Button onClick={()=>change("test")} disabled={busy}>Wyślij test</Button>
        <Button variant="outline" onClick={()=>change("disable")} disabled={busy}>Wyłącz na tym urządzeniu</Button>
      </div>
    </>}
    {message && <p role="status">{message}</p>}
    {error && <p role="alert" className="text-red-300">{error} {!setup && <button className="underline" onClick={()=>reload(v=>v+1)}>Ponów</button>}</p>}
  </section>;
}

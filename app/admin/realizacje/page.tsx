"use client";
import {useCallback,useEffect,useState} from "react";
import Link from "next/link";
import {Images,Plus} from "lucide-react";
import {useAdminAuth} from "@/hooks/useAdminAuth";
import {createClient} from "@/lib/supabase/client";
import {AdminHeader} from "@/components/admin/AdminHeader";
import {AdminDrawer} from "@/components/admin/AdminDrawer";
import {Button} from "@/components/ui/button";
import {type Project,categories,bucket,compress,objectKey} from "@/lib/portfolio";

const field="mt-1 block w-full min-w-0 rounded-xl border bg-background p-3 text-base";
type Photo={id:string;file?:Blob;url?:string};
const empty=():Project=>({id:crypto.randomUUID(),title:"",description:"",category:categories[0],city:"",published:false,photos:[],updated_at:""});

function PhotoPreview({project,photo}:{project:string;photo:Photo}){
  const [url,setUrl]=useState("");
  useEffect(()=>{
    let active=true;
    let src="";
    const show=(file:Blob)=>{
      if(active){src=URL.createObjectURL(file);setUrl(src);}
    };
    if(photo.file)show(photo.file);
    else void createClient().storage.from(bucket).download(objectKey(project,photo.id)).then(({data})=>{if(data)show(data);});
    return ()=>{active=false;if(src)URL.revokeObjectURL(src);};
  },[project,photo.id,photo.file]);
  return url?<img className="size-full object-cover" alt="" src={url}/>:<Images className="m-auto size-6"/>;
}

export default function Projects(){
  const {user,isLoading,logout}=useAdminAuth();
  const [list,setList]=useState<Project[]>([]);
  const [entry,setEntry]=useState<Project>();
  const [photos,setPhotos]=useState<Photo[]>([]);
  const [busy,lock]=useState(false);
  const [dirty,mark]=useState(false);
  const [error,setError]=useState("");
  const [feedback,setFeedback]=useState("");
  const [loading,setLoading]=useState(true);
  const load=useCallback(async()=>{
    setLoading(true);
    const {data,error}=await createClient().from("mpe_portfolio").select("*").order("updated_at",{ascending:false});
    if(error)setError("Nie udało się odczytać realizacji. Odśwież stronę.");
    else setList(data);
    setLoading(false);
  },[]);
  useEffect(()=>{if(user)void load();},[user,load]);
  function edit(project:Project){
    setEntry(project);mark(false);setError("");setFeedback("");
    setPhotos(project.photos.map(id=>({id})));
  }
  function patch(changes:Partial<Project>){mark(true);setEntry(e=>e&&({...e,...changes}));}
  async function add(files:File[]){
    if(!files.length)return;
    if(photos.length+files.length>8){setError("Możesz dodać do 8 zdjęć w jednej realizacji.");return;}
    setError("");lock(true);
    try{
      const additions:Photo[]=[];
      for(const file of files)additions.push({id:crypto.randomUUID(),file:await compress(file)});
      setPhotos([...photos,...additions]);mark(true);
    }catch(e){setError(e instanceof Error?e.message:"Błąd odczytu zdjęcia.");}
    finally{lock(false);}
  }
  async function save(p:Project,images:Photo[],publish:boolean,remove=false){
    if(busy)return;
    if(!remove&&(!p.title.trim()||!images.length)){setError("Podaj tytuł i dodaj przynajmniej jedno zdjęcie.");return;}
    if(remove&&!confirm("Trwale usunąć realizację wraz ze zdjęciami?"))return;
    if(publish&&!confirm("Opublikować zdjęcia i opis na stronie MPE? Upewnij się, że masz zgodę i zdjęcia nie ujawniają prywatnych danych."))return;
    setError("");setFeedback("");lock(true);
    const db=createClient(),store=db.storage.from(bucket);
    const uploaded:string[]=[];
    let writing=false;
    try{
      for(const photo of images){
        if(!photo.file||remove)continue;
        const key=objectKey(p.id,photo.id);
        const {error}=await store.upload(key,photo.file,{contentType:"image/jpeg",cacheControl:"0"});
        if(error)throw error;
        uploaded.push(key);
      }
      const payload={...p,title:p.title.trim(),city:p.city.trim(),photos:images.map(i=>i.id),published:publish,updated_at:new Date().toISOString()};
      const table=db.from("mpe_portfolio");
      const action=remove?table.delete():p.updated_at?table.update(payload):table.insert(payload);
      writing=true;
      const {error}=await (p.updated_at?action.eq("id",p.id).eq("updated_at",p.updated_at):action).select("id").single();
      if(error){if(error.code==="PGRST116")writing=false;throw error;}
      const obsolete=p.photos.filter(id=>remove||!payload.photos.includes(id)).map(id=>objectKey(p.id,id));
      setEntry(undefined);setPhotos([]);mark(false);
      setFeedback(remove?"Realizacja usunięta.":publish?"Opublikowano na stronie MPE.":"Zapisano jako ukrytą realizację.");
      if(obsolete.length){
        const {error}=await store.remove(obsolete);
        if(error)setError("Zapisano zmiany, ale nie udało się usunąć części prywatnych plików.");
      }
      await load();
    }catch{
      if(!writing&&uploaded.length)await store.remove(uploaded);
      setError("Nie udało się potwierdzić zapisu. Sprawdź listę realizacji i połączenie przed ponowieniem.");
    }finally{lock(false);}
  }
  if(!user)return <div className="p-8">{isLoading?"Sprawdzam dostęp…":<Link href="/admin/login">Zaloguj się</Link>}</div>;
  return <div className="min-h-dvh bg-background">
    <AdminHeader onLogout={logout}/>
    <main className="mx-auto max-w-6xl space-y-5 px-4 py-6">
      <Link href="/admin" className="text-sm text-muted-foreground">← Panel MPE</Link>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Realizacje</h1>
        <Button disabled={busy} onClick={()=>edit(empty())}><Plus/>Dodaj realizację</Button>
      </div>
      <p className="text-sm text-muted-foreground">Tylko opublikowane realizacje pojawiają się na stronie. Pierwsze zdjęcie jest okładką.</p>
      {!entry&&error&&<p role="alert" className="text-red-300">{error}</p>}
      {feedback&&<p role="status" className="text-emerald-400">{feedback}</p>}
      {loading?<p>Ładowanie…</p>:!list.length&&!error&&<div className="rounded-2xl border border-dashed p-10 text-center">Dodaj pierwszą realizację, aby przygotować galerię.</div>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(p=><article key={p.id} className="overflow-hidden rounded-2xl border bg-card">
          <div className="grid aspect-video bg-muted"><PhotoPreview project={p.id} photo={{id:p.photos[0]}}/></div>
          <div className="space-y-3 p-4">
            <p className={p.published?"text-emerald-400":"text-muted-foreground"}>{p.published?"Opublikowana":"Ukryta"} · {p.photos.length} zdjęć</p>
            <h2 className="break-words font-bold">{p.title}</h2>
            <p className="text-sm text-muted-foreground">{[p.category,p.city].filter(Boolean).join(" • ")}</p>
            <div className="flex gap-2"><Button disabled={busy} variant="outline" onClick={()=>edit(p)}>Edytuj</Button>
              <Button disabled={busy} onClick={()=>save(p,p.photos.map(id=>({id})),!p.published)}>{p.published?"Ukryj":"Opublikuj"}</Button></div>
          </div>
        </article>)}
      </div>
    </main>
    <AdminDrawer open={!!entry} onClose={()=>setEntry(undefined)} title={entry?.updated_at?"Edytuj realizację":"Nowa realizacja"} description="Zdjęcia i opis na stronie głównej" busy={busy} dirty={dirty}>
      {entry&&<fieldset disabled={busy} className="min-w-0 space-y-4 text-sm">
        <label className="block">Tytuł<input className={field} maxLength={100} value={entry.title} onChange={e=>patch({title:e.target.value})}/></label>
        <label className="block">Kategoria<select className={field} value={entry.category} onChange={e=>patch({category:e.target.value})}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
        <label className="block">Miejscowość bez adresu<input className={field} maxLength={80} value={entry.city} onChange={e=>patch({city:e.target.value})}/></label>
        <label className="block">Opis<textarea className={field} maxLength={800} rows={4} value={entry.description} onChange={e=>patch({description:e.target.value})}/></label>
        <label className="block">Zdjęcia ({photos.length}/8)<input type="file" accept="image/*" multiple className={field} onChange={e=>{void add(Array.from(e.target.files||[]));e.target.value="";}}/></label>
        <p className="text-xs text-muted-foreground">Zdjęcia są zmniejszane na urządzeniu przed przesłaniem. Do 30 MB na plik źródłowy.</p>
        <div className="grid grid-cols-2 gap-3">{photos.map((pic,i)=><div className="space-y-1" key={pic.id}>
          <div className="grid aspect-square overflow-hidden rounded-xl bg-muted"><PhotoPreview project={entry.id} photo={pic}/></div>
          <button className="w-full py-2 text-primary" disabled={!i} onClick={()=>{mark(true);setPhotos([pic,...photos.filter(f=>f!==pic)]);}}>{i?"Na okładkę":"Okładka"}</button>
          <button className="w-full py-2" onClick={()=>{mark(true);setPhotos(photos.filter(f=>f!==pic));}}>Usuń zdjęcie</button>
        </div>)}</div>
        {error&&<p role="alert" className="text-red-300">{error}</p>}
        {busy&&<p role="status">Przetwarzanie…</p>}
        <Button className="h-12 w-full" onClick={()=>save(entry,photos,true)}>{entry.published?"Zapisz i zaktualizuj stronę":"Opublikuj"}</Button>
        <Button variant="outline" className="w-full" onClick={()=>save(entry,photos,false)}>{entry.published?"Zapisz i ukryj":"Zapisz szkic"}</Button>
        {entry.updated_at&&<Button variant="ghost" className="w-full text-red-300" onClick={()=>save(entry,[],false,true)}>Usuń realizację</Button>}
      </fieldset>}
    </AdminDrawer>
  </div>;
}

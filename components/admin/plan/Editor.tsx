"use client";
import { useState, useEffect, useRef, type FormEvent } from "react";
import {
  Layers,
  Plus,
  Minus,
  Hand,
  MapPin,
  Route,
  Undo2,
  Save,
  ImagePlus,
  Settings2,
} from "lucide-react";
import {changePoints, isOn, outlet, simulationMarks} from "./simulation";
import type {Model} from "./InstallationView";
import { AdminDrawer } from "../AdminDrawer";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import {
  assets,
  planKey,
  planWrite,
  visible,
  updateMark,
  symbols,
  kinds,
  type Floor,
  type Mark,
  type Kind,
  type XY,
} from "@/lib/plan";
import { Offline } from "./Offline";
import { Share } from "./Share";
import { Costs, Worksite } from "./Worksite";
import { stage, stages, progress, type Stage } from "@/lib/plan";
import { CabinetView } from "./Cabinet";
import { Assistant } from "./Assistant";
import { renderPage } from "./pdf";
import { removeFloor } from "@/lib/plan";
import { Board } from "./Board";
import { PrivateImage, picture } from "./media";

const field =
  "mt-1 block min-w-0 w-full rounded-xl border bg-background p-3 text-base";
const accept = "image/png,image/jpeg,image/webp";
const tools = [
  ["pan", Hand, "Przesuń"],
  ["point", MapPin, "Punkt"],
  ["route", Route, "Trasa"],
] as const;
type Mode = (typeof tools)[number][0];
type Props = {
  project: string;
  alternate?:()=>void;
  initial: { model?:Model; off?:string[]; name: string; revision: number; floors: Floor[] };
};
export function Editor({ project, initial, alternate }: Props) {
  const native=!!initial.model;
  const [layer, setLayer]=useState(native?"4":"");
  const [routes, showRoutes]=useState(true);
  const [labels, showLabels]=useState(true);
  const [lit, illuminate]=useState<string[]>([]);
  const [selectedPoint, optionsFor]=useState<string>();
  function activate(ids:string[]){
    const points=marks.filter(m=>ids.includes(m.id));
    illuminate(prev=>changePoints(points,prev,inactive));
  }
  function operate(m:Mark){
    optionsFor(m.id);
    if(m.channels?.length===1) activate(m.channels[0].ids);
    else if(!m.channels && (outlet(m)||m.kind==="light")) activate([m.id]);
  }
  const [floors, set] = useState(initial.floors);
  const [revision, version] = useState(initial.revision);
  const [current, select] = useState(floors[0]?.id);
  const floor = floors.find((f) => f.id === current) || floors[0];
  const [extra, openExtra] = useState<
    "din" | "ai" | "site" | "cost" | "share" | "offline"
  >();
  useEffect(() => {
    if (location.hash === "#offline") openExtra("offline");
  }, []);
  const [pdf, isPDF] = useState(false);
  const [showAI, toggleAI] = useState(true);
  const [mode, tool] = useState<Mode>("pan");
  const [zoom, scale] = useState(1);
  const [hidden, hide] = useState<Kind[]>([]);
  const [room, chooseRoom] = useState("");
  const [technical, schematic] = useState(true);
  const [original, source] = useState(false);
  const [simulation, simulate] = useState(false);
  const [inactive, cut] = useState<string[]>(initial.off||[]);
  function toggle(c: string) {
    cut(prev => prev.includes(c) ? prev.filter(v=>v!==c) : [...prev,c]);
  }
  const [filter, focus] = useState("");
  const [kind, pick] = useState<Kind>("socket");
  const [circuit, assign] = useState("");
  const [path, draw] = useState<XY[]>([]);
  const [mark, edit] = useState<Mark>();
  const [panel, show] = useState<"floor" | "new" | "layers" | "mark">();
  const [dirty, change] = useState(false);
  const [busy, lock] = useState(false);
  const [error, fail] = useState("");
  const history = useRef<Floor[][]>([]);
  const files = useRef(new Map<string, File>());
  const uploaded = useRef(new Set<string>());
  const persisted = useRef(assets(initial.floors));
  const circuits = [
    ...new Set(
      floors
        .flatMap((f) => f.marks.map((m) => m.circuit))
        .concat(floors[0]?.cabinet?.devices.map((d) => d.circuit) || [])
        .filter(Boolean),
    ),
  ].sort((a,b)=>a.localeCompare(b,"pl",{numeric:true}));
  const rooms = [...new Set(floor?.marks.map(m=>m.room).filter(Boolean))].sort();
  const drawing = floor?.drawing;
  const layers=floor?.layers;
  const marks =
    floor?.marks.filter(
      (m) => (routes || m.path.length===1) &&
        (!layer || m.layer===layer || m.kind==="board") &&
        (showAI || !m.ai) && (!room || room === m.room) &&
        (filter === "?" ? !m.circuit && m.kind !== "board" && !hidden.includes(m.kind) : visible(m, hidden, filter)),
    ) || [];
  const displayed=simulation ? simulationMarks(marks) : marks;
  const selected=displayed.find(m=>m.id===selectedPoint);
  const channels=selected?.channels;
  useEffect(()=>optionsFor(undefined),[current,layer,room,filter]);
  const savedFloors = useRef(initial.floors);
  const changed = savedFloors.current !== floors;
  const warn = useRef((e: BeforeUnloadEvent) => {
    e.preventDefault();
    e.returnValue = true;
  }).current;
  useEffect(() => {
    if (!changed && !dirty && !path.length) return;
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [changed, dirty, path.length]);
  function commit(next: Floor[]) {
    history.current = [...history.current.slice(-39), floors];
    set(next);
    fail("");
  }
  function update(m: Mark, remove = false) {
    commit(updateMark(floors, floor.id, m, remove));
  }
  function close() {
    show(undefined);
    isPDF(false);
    change(false);
    edit(undefined);
    fail("");
  }
  function details(m: Mark) {
    edit(m);
    show("mark");
    fail("");
  }
  function create(points: XY[]) {
    details({
      id: crypto.randomUUID(),
      path: points,
      layer:layer||undefined,
      kind,
      circuit: filter === "?" ? "" : filter || circuit,
      room,
      height: "",
      wire: "",
      note: "",
    });
  }
  function reset() {
    chooseRoom(""); setLayer(""); optionsFor(undefined); illuminate([]); source(false); simulate(false); cut([]);
    toggleAI(true);
    tool("pan");
    focus("");
    hide([]);
    scale(1);
    draw([]);
  }
  async function attach(file?: File) {
    if (!file?.size) return;
    const image = await picture(file);
    files.current.set(image.id, file);
    return image;
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = new FormData(e.currentTarget);
    const read = (key: string) => String(form.get(key) || "").trim();
    lock(true);
    try {
      if (panel === "mark" && mark) {
        const image = await attach(form.get("photo") as File);
        const next = {
          ...progress(mark, read("stage") as Stage),
          meters:
            mark.path.length > 1
              ? Number(read("meters")) || undefined
              : undefined,
          kind: read("kind") as Kind,
          layer:read("layer")||undefined,
          ...(read("kind")!==mark.kind?{channels:undefined,rotation:0}:{}),
          circuit: read("circuit").toUpperCase(),
          height: read("height"),
          room: read("room"),
          wire: read("wire"),
          note: read("note"),
          photo: image?.id || (form.has("clear") ? undefined : mark.photo),
        };
        if(layer && next.layer!==layer)setLayer("");
        update(next);
        pick(next.kind);
        assign(next.circuit);
        if(room && next.room!==room) chooseRoom("");
        hide(hidden.filter((k) => k !== next.kind));
        if (filter !== next.circuit) focus("");
        draw([]);
        tool("pan");
      } else {
        const name = read("name");
        if (!name) throw Error("Podaj nazwę kondygnacji.");
        if (panel === "new" && floors.length >= 50)
          throw Error("Limit 50 kondygnacji.");
        const input = form.get("image") as File;
        const image = await attach(
          pdf ? await renderPage(input, Number(read("page"))) : input,
        );
        const old = panel === "floor" ? floor : undefined;
        if (
          image &&
          old?.marks.length &&
          !confirm(
            "Punkty pozostaną w tych samych proporcjach. Po zmianie rzutu sprawdź ich położenie. Kontynuować?",
          )
        )
          return;
        const next = {
          ...old,
          id: old?.id || crypto.randomUUID(),
          name,
          image: image?.id || old?.image,
          drawing: image ? undefined : old?.drawing,
          ratio: image?.ratio || old?.ratio || 1.414,
          marks: old?.marks || [],
        };
        commit(
          old
            ? floors.map((f) => (f.id === old.id ? next : f))
            : [...floors, next],
        );
        select(next.id);
        reset();
      }
      close();
    } catch (err) {
      fail(err instanceof Error ? err.message : "Sprawdź dane.");
    } finally {
      lock(false);
    }
  }
  async function syncOffline(next: Floor[]) {
    if (changed || busy) throw Error("Najpierw zapisz plan.");
    const { data, error } = await createClient()
      .from("mpe_installation_plans")
      .update(planWrite(project, revision, next))
      .eq("project_id", project)
      .eq("revision", revision)
      .select("revision")
      .maybeSingle();
    if (error)
      throw Error(
        "Nie potwierdzono zapisu. Sprawdź połączenie i odśwież plan. Zmiany lokalne pozostają na urządzeniu.",
      );
    if (!data)
      throw Error(
        "Plan zmienił się na innym urządzeniu. Odśwież stronę i sprawdź różnice. Zachowano lokalną listę.",
      );
    savedFloors.current = next;
    history.current = [];
    set(next);
    version(data.revision);
    return data.revision as number;
  }
  async function save() {
    if (busy || !changed) return;
    lock(true);
    fail("");
    try {
      const db = createClient(),
        store = db.storage.from("mpe-plans");
      const used = assets(floors);
      for (const id of used) {
        const file = files.current.get(id);
        if (!file || uploaded.current.has(id)) continue;
        const { error } = await store.upload(planKey(project, id), file, {
          upsert: false,
        });
        if (error)
          throw Error("Nie udało się przesłać obrazu. Spróbuj ponownie.");
        uploaded.current.add(id);
      }
      const table = db.from("mpe_installation_plans"),
        row = planWrite(project, revision, floors);
      const request = initial.model ? db.from("mpe_installation_views")
          .update({body:{...initial.model,mpeFloors:floors},revision:revision+1})
          .eq("project_id",project).eq("part","plan").eq("revision",revision)
        : revision
        ? table.update(row).eq("project_id", project).eq("revision", revision)
        : table.insert(row);
      const { data, error } = await request.select("revision").maybeSingle();
      if (error && error.code !== "23505")
        throw Error("Nie udało się zapisać planu. Sprawdź połączenie.");
      if (!data)
        throw Error(
          "Plan zmienił się na innym urządzeniu. Nie nadpisano zmian. Odśwież stronę, aby wczytać zapisaną wersję.",
        );
      const obsolete = [
        ...new Set([...persisted.current, ...uploaded.current]),
      ].filter((id) => !used.has(id));
      persisted.current = used;
      uploaded.current.clear();
      files.current.clear();
      history.current = [];
      savedFloors.current = floors;
      version(data.revision);
      if (obsolete.length) {
        const { error } = await store.remove(
          obsolete.map((id) => planKey(project, id)),
        );
        if (error)
          fail("Plan zapisany. Nie usunięto poprzednich obrazów z magazynu.");
      }
    } catch (err) {
      fail(err instanceof Error ? err.message : "Nie udało się zapisać planu.");
    } finally {
      lock(false);
    }
  }
  const title =
    panel === "layers"
      ? "Warstwy i obwody"
      : panel === "new"
        ? "Dodaj kondygnację"
        : panel === "floor"
          ? "Ustawienia kondygnacji"
          : mark?.path.length === 1
            ? "Punkt instalacji"
            : "Trasa przewodu";
  const existing = mark && floor?.marks.some((m) => m.id === mark.id);
  const options = kinds.map((k) => (
    <option key={k} value={k}>
      {symbols[k][0]}
    </option>
  ));
  return (
    <div className="flex h-full flex-col overflow-hidden bg-background text-foreground">
      <header className="flex shrink-0 items-center gap-1 border-b p-1.5 sm:gap-2">
        {floor ? <select aria-label="Kondygnacja" disabled={busy || !!path.length} className="h-10 min-w-0 flex-1 rounded-lg border bg-background px-2 text-sm font-bold" value={floor.id}
          onChange={e=>{
            if(e.target.value==="@other"){alternate?.();return}
            const target=floors.find(f=>f.id===e.target.value);
            select(e.target.value);reset();
            setLayer(target?.layers?Object.keys(target.layers)[0]||"":"");
          }}>
          {floors.map(f=><option key={f.id} value={f.id}>{f.name}</option>)}
          {alternate&&<option value="@other">{native?"Rzut źródłowy E-2":"Model instalacji"}</option>}
        </select>:<strong className="min-w-0 flex-1 truncate">{initial.name}</strong>}
        {floor && <Button variant="outline" className="size-10 p-0" disabled={busy||!!path.length} aria-label="Warstwy i ustawienia" onClick={()=>show("layers")}><Layers/></Button>}
        <Button
          variant="outline"
          aria-label="Cofnij zmianę"
          disabled={!history.current.length || busy || !!path.length}
          onClick={() => {
            set(history.current.pop()!);
            reset();
            fail("");
          }}
        >
          <Undo2 />
        </Button>
        <Button disabled={!changed || busy || !!path.length} onClick={save}>
          <Save />
          {busy?"…":changed?"Zapisz *":"Zapisz"}
        </Button>
      </header>
      {error && !panel && (
        <p role="alert" className="bg-red-950 p-3 text-sm text-red-200">
          {error}
        </p>
      )}
      {!floor ? (
        <section className="m-auto max-w-md space-y-4 p-6 text-center">
          <ImagePlus className="mx-auto size-11 text-primary" />
          <h2 className="text-2xl font-semibold">Pierwszy rzut instalacji</h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Dodaj kondygnację i wgraj rzut budynku lub zacznij od pustej siatki.
            Każde piętro ma osobne punkty i trasy.
          </p>
          <Button disabled={busy} onClick={() => show("new")}>
            <Plus />
            Dodaj kondygnację
          </Button>
        </section>
      ) : (
        <>
          <div className="flex shrink-0 gap-1 overflow-x-auto border-b p-1.5 text-xs">
            {([["din","Rozdzielnica"],["cost","Wycena"],["site","Budowa"],["share","Klient"],["ai","Nuna AI"],["offline","Offline"]] as const)
              .filter(([id])=>!native||id!=="offline").map(([id,title])=>
                <button key={id} disabled={busy||!!path.length} className="shrink-0 rounded-lg bg-muted px-3 py-2.5 font-semibold first:bg-primary/15 first:text-primary" onClick={()=>openExtra(id)}>{title}</button>)}
          </div>
          {extra === "site" && (
            <Worksite
              floors={floors}
              close={() => openExtra(undefined)}
              apply={commit}
              inspect={(f, m) => {
                select(f.id);
                reset();
                openExtra(undefined);
                details(m);
              }}
            />
          )}
          {extra === "cost" && (
            <Costs
              floors={floors}
              close={() => openExtra(undefined)}
              apply={commit}
              rev={revision + (changed ? 1 : 0)}
            />
          )}
          {extra === "share" && (
            <Share
              floors={floors}
              close={() => openExtra(undefined)}
              project={project}
              rev={revision}
              changed={changed}
            />
          )}
          {extra === "din" && (
            <CabinetView
              floors={floors}
              inactive={inactive}
              toggle={(c)=>{simulate(true);tool("pan");toggle(c)}}
              close={() => openExtra(undefined)}
              apply={(cabinet) => {
                commit([{ ...floors[0], cabinet }, ...floors.slice(1)]);
                openExtra(undefined);
              }}
              jump={(id, c) => {
                toggleAI(true); setLayer(""); showRoutes(true); tool("pan"); source(false); chooseRoom(""); hide([]); scale(1); draw([]);
                select(id);
                focus(c);
                openExtra(undefined);
              }}
            />
          )}
          {extra === "ai" && (
            <Assistant
              floors={floors}
              floor={floor}
              close={() => openExtra(undefined)}
            />
          )}
          {floor && <div className="flex shrink-0 gap-1 border-b p-1.5 text-xs">
            {layers && <select aria-label="Warstwa" className="h-9 min-w-0 flex-[1.4] rounded-lg border bg-background px-1" value={layer} disabled={!!path.length} onChange={e=>{setLayer(e.target.value);focus("");hide([]);chooseRoom("");scale(1)}}>
              <option value="">Wszystko</option>{Object.entries(layers).map(([v,n])=><option key={v} value={v}>{n}</option>)}
            </select>}
            {drawing && floor.image && <button className="rounded-lg border px-2" onClick={()=>source(!original)}>{original?"Szkic":"PDF"}</button>}
            <select aria-label="Obwód planu" value={filter} disabled={!!path.length} className="h-9 min-w-0 max-w-56 flex-1 rounded-lg border bg-background px-1" onChange={e=>{focus(e.target.value);setLayer("");hide([]);if(room)scale(1);chooseRoom("")}}>
              <option value="">Obwody</option>
              {circuits.map(c=><option key={c} value={c}>{c} · {drawing?.labels[c] || "Obwód"} ({floor.marks.filter(m=>m.circuit===c && m.path.length===1).length})</option>)}
              <option value="?">Bez numeru</option>
            </select>
            <select aria-label="Pomieszczenie" className="min-w-0 max-w-48 flex-1 rounded-lg border bg-background px-1" value={room} disabled={!!path.length} onChange={e=>{chooseRoom(e.target.value);scale(e.target.value ? (window.innerWidth<650?2.5:1.55):1)}}>
              <option value="">Pokoje</option>{rooms.map(r=><option key={r}>{r}</option>)}
            </select>
            <button type="button" aria-pressed={simulation} disabled={!!path.length} className="shrink-0 rounded-lg bg-primary px-2 font-semibold text-primary-foreground" onClick={()=>{tool("pan");simulate(!simulation);illuminate([]);optionsFor(undefined)}}>{simulation ? "Zakończ" : "Symulacja"}</button>
          </div>}
          <div className="relative flex min-h-0 flex-1 flex-col" inert={busy}>
            <Board
              key={floor.id}
              technical={technical} labels={labels} lit={lit} operate={operate} native={native}
              selectedRoom={room}
              original={original}
              simulation={simulation}
              inactive={inactive}
              project={project}
              floor={floor}
              files={files.current}
              zoom={zoom}
              marks={displayed}
              mode={mode}
              kind={kind}
              path={path}
              place={(p) =>
                mode === "point" ? create([p]) : draw([...path, p])
              }
              edit={details}
              move={update}
            />
            <div className="absolute bottom-3 right-3 flex items-center rounded-xl border bg-background shadow-lg">
              <Button
                aria-label="Oddal"
                variant="ghost"
                onClick={() => scale(Math.max(1, zoom / 1.5))}
              >
                <Minus />
              </Button>
              <button
                className="min-w-14 py-2 text-sm"
                onClick={() => scale(1)}
              >
                {Math.round(zoom * 100)}%
              </button>
              <Button
                aria-label="Powiększ"
                variant="ghost"
                onClick={() => scale(Math.min(12, zoom * 1.5))}
              >
                <Plus />
              </Button>
            </div>
          </div>
          <div className="space-y-2 border-t p-2 pb-[max(10px,env(safe-area-inset-bottom))] sm:px-5">
            {simulation ? <div className="space-y-2">
              {channels && channels.length>1 ? <div className="grid max-h-24 grid-cols-2 gap-1 overflow-y-auto" aria-label="Klawisze panelu">
                {channels.map(ch=>{
                  const points=marks.filter(m=>ch.ids.includes(m.id));
                  const powered=points.some(m=>!inactive.includes(m.circuit));
                  const on=points.some(m=>isOn(m,lit,inactive));
                  return <button type="button" key={ch.ids.join(",")} disabled={!powered} aria-pressed={on}
                    className="min-h-10 rounded-lg border px-1 text-xs font-semibold aria-pressed:bg-primary aria-pressed:text-primary-foreground disabled:opacity-50"
                    onClick={()=>activate(ch.ids)}>{ch.name} · {!powered?"Brak zasilania":on?"WŁ":"WYŁ"}</button>
                })}
              </div> : <p role="status" className="text-center text-xs">
                {!selected ? "Dotknij łącznika, lampy lub gniazda" : (()=>{
                  const ids=channels?.[0]?.ids||[selected.id];
                  const points=marks.filter(m=>ids.includes(m.id));
                  if(!channels?.length && !outlet(selected) && selected.kind!=="light")
                    return channels ? "Brak widocznych lamp · sprawdź filtry" : "Brak przypisanego sterowania";
                  return [channels?.[0]?.name||selected.note.split(" · ")[0]||symbols[selected.kind][0],
                    [...new Set(points.map(m=>m.circuit))].join(", "),
                    points.every(m=>inactive.includes(m.circuit))?"Brak zasilania":points.some(m=>isOn(m,lit,inactive))?"WŁ":"WYŁ"].filter(Boolean).join(" · ");
                })()}
              </p>}
              <div className="flex gap-1 overflow-x-auto" aria-label="Zasilanie obwodów">
                {circuits.map(c=><button type="button" key={c} aria-pressed={!inactive.includes(c)}
                  onClick={()=>toggle(c)} className={"min-w-10 rounded-lg px-2 py-1 text-xs font-bold text-white "+(inactive.includes(c)?"bg-slate-500":"bg-primary !text-primary-foreground")}>{c}<br/>{inactive.includes(c)?"WYŁ":"WŁ"}</button>)}
              </div></div> : <>
            {mode === "pan" ? (
              <p className="text-center text-xs text-muted-foreground">
                {filter || "Widoczne"} ·{" "}
                {marks.filter((m) => m.path.length === 1).length} pkt ·{" "}
                {marks.filter((m) => m.path.length > 1).length} tras · Dotknij
                lub przeciągnij symbol
              </p>
            ) : (
              <div className="flex items-center gap-2">
                <select
                  aria-label="Rodzaj instalacji"
                  className="min-w-0 flex-1 rounded-lg border bg-background p-2"
                  value={kind}
                  onChange={(e) => pick(e.target.value as Kind)}
                >
                  {options}
                </select>
                <span className="text-xs text-muted-foreground">
                  {mode === "point"
                    ? "Dotknij rzutu"
                    : "Wskaż załamania · " + path.length}
                </span>
              </div>
            )}
            {path.length ? (
              <div className="flex justify-center gap-2">
                <Button
                  variant="outline"
                  onClick={() => draw(path.slice(0, -1))}
                >
                  Cofnij
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    draw([]);
                    tool("pan");
                  }}
                >
                  Anuluj
                </Button>
                <Button disabled={path.length < 2} onClick={() => create(path)}>
                  Zakończ
                </Button>
              </div>
            ) : (
              <div className="mx-auto grid max-w-xl grid-cols-3 gap-1">
                {tools.map(([key, Icon, label]) => (
                  <Button
                    key={key}
                    aria-pressed={mode === key}
                    variant={mode === key ? "default" : "ghost"}
                    className="h-11 px-1"
                    onClick={() => tool(key)}
                  >
                    <Icon />
                    {label}
                  </Button>
                ))}
              </div>
            )}
            </>}
          </div>
        </>
      )}
      {extra === "offline" && (
        <Offline
          floors={floors}
          project={project}
          revision={revision}
          changed={changed}
          close={() => openExtra(undefined)}
          sync={syncOffline}
        />
      )}
      {panel && (
        <AdminDrawer
          open
          onClose={close}
          title={title}
          description={floor?.name || initial.name}
          dirty={dirty}
          busy={busy}
          footer={
            panel === "layers" ? (
              <Button className="h-12 w-full" onClick={close}>
                Pokaż plan
              </Button>
            ) : (
              <Button
                type="submit"
                form="plan-form"
                disabled={busy}
                className="h-12 w-full"
              >
                Zastosuj na planie
              </Button>
            )
          }
        >
          {error && (
            <p role="alert" className="mb-3 text-red-400">
              {error}
            </p>
          )}
          {panel === "layers" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" onClick={()=>show("floor")}><Settings2/>Ustawienia rzutu</Button>
                <Button variant="outline" onClick={()=>show("new")}><Plus/>Kondygnacja</Button>
              </div>
              <div className="grid gap-2">
                <button className="rounded-lg border p-3" onClick={()=>schematic(v=>!v)}>Symbole {technical?"schematyczne":"kolorowe"}</button>
                <label><input type="checkbox" checked={routes} onChange={e=>showRoutes(e.target.checked)}/> Trasy przewodów</label>
                <label><input type="checkbox" checked={labels} onChange={e=>showLabels(e.target.checked)}/> Oznaczenia punktów</label>
              </div>
              <label>
                Obwód
                <select
                  className={field}
                  value={filter}
                  onChange={(e) => focus(e.target.value)}
                >
                  <option value="">Wszystkie obwody</option>
                  {drawing && <option value="?">Bez numeru</option>}
                  {circuits.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <Button
                variant="outline"
                onClick={() => {
                  toggleAI(true);
                  chooseRoom(""); setLayer(""); showRoutes(true);
                  hide([]);
                  focus("");
                }}
              >
                Pokaż wszystko
              </Button>
              <label className="flex gap-3">
                <input
                  type="checkbox"
                  className="size-5"
                  checked={showAI}
                  onChange={(e) => toggleAI(e.target.checked)}
                />
                Punkty z AI
              </label>
              {kinds.map((k) => (
                <label
                  key={k}
                  className="flex items-center gap-3 border-b pb-3"
                >
                  <input
                    type="checkbox"
                    className="size-5 accent-yellow-500"
                    checked={!hidden.includes(k)}
                    onChange={() =>
                      hide(
                        hidden.includes(k)
                          ? hidden.filter((x) => x !== k)
                          : [...hidden, k],
                      )
                    }
                  />
                  <span
                    className="grid size-7 place-items-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: symbols[k][1] }}
                  >
                    {symbols[k][2]}
                  </span>
                  {symbols[k][0]}
                  <span className="ml-auto">
                    {
                      floor.marks.filter(
                        (m) =>
                          m.kind === k && (filter === "?" ? !m.circuit && m.kind !== "board" : !filter || m.circuit === filter),
                      ).length
                    }
                  </span>
                </label>
              ))}
            </div>
          ) : (
            <form
              id="plan-form"
              onSubmit={submit}
              onChange={() => change(true)}
              className="space-y-4 text-sm [&_label]:block"
            >
              {mark ? (
                <>
                  {layers && <label>Warstwa<select name="layer" className={field} defaultValue={mark.layer||""}>
                    <option value="">Bez warstwy</option>
                    {Object.entries(layers).map(([id,name])=><option value={id} key={id}>{name}</option>)}
                  </select></label>}
                  <label>
                    Rodzaj punktu
                    <select
                      name="kind"
                      className={field}
                      defaultValue={mark.kind}
                    >
                      {options}
                    </select>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <label>
                      Obwód
                      <input
                        className={field}
                        defaultValue={mark.circuit}
                        list="circuits"
                        name="circuit"
                        placeholder="np. Q01"
                        maxLength={24}
                      />
                    </label>
                    <datalist id="circuits">
                      {circuits.map((c) => (
                        <option key={c} value={c} />
                      ))}
                    </datalist>
                    {mark.path.length === 1 ? (
                      <label>
                        Wysokość (cm)
                        <input
                          className={field}
                          defaultValue={mark.height}
                          name="height"
                          type="number"
                          min="0"
                          max="9999"
                          step="0.1"
                        />
                      </label>
                    ) : (
                      <label>
                        Przewód
                        <input
                          className={field}
                          defaultValue={mark.wire}
                          name="wire"
                          maxLength={80}
                        />
                      </label>
                    )}
                  </div>
                  <label>
                    Status prac
                    <select
                      className={field}
                      name="stage"
                      defaultValue={stage(mark)}
                    >
                      {stages.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                  {mark.path.length > 1 && (
                    <label>
                      Długość przewodu w metrach
                      <input
                        className={field}
                        type="number"
                        step="0.01"
                        min="0.01"
                        max="10000"
                        inputMode="decimal"
                        name="meters"
                        defaultValue={mark.meters}
                      />
                    </label>
                  )}
                  <label>
                    Pomieszczenie
                    <input
                      className={field}
                      defaultValue={mark.room}
                      name="room"
                      maxLength={90}
                    />
                  </label>
                  <label>
                    Notatka
                    <textarea
                      rows={3}
                      className={field}
                      name="note"
                      defaultValue={mark.note}
                      maxLength={1000}
                    />
                  </label>
                  {mark.photo && (
                    <>
                      <div className="relative h-48">
                        <PrivateImage
                          project={project}
                          id={mark.photo}
                          file={files.current.get(mark.photo)}
                          alt="Zdjęcie instalacji"
                        />
                      </div>
                      <label>
                        <input type="checkbox" name="clear" /> Usuń zdjęcie
                      </label>
                    </>
                  )}
                  <label>
                    Zdjęcie · JPG, PNG lub WebP do 12 MB
                    <input
                      className={field}
                      type="file"
                      accept={accept}
                      name="photo"
                    />
                  </label>
                  {existing && (
                    <Button
                      disabled={busy}
                      type="button"
                      variant="destructive"
                      onClick={() => {
                        if (confirm("Usunąć oznaczenie z planu?")) {
                          update(mark, true);
                          close();
                        }
                      }}
                    >
                      Usuń z planu
                    </Button>
                  )}
                </>
              ) : (
                <>
                  <label>
                    Nazwa kondygnacji
                    <input
                      className={field}
                      name="name"
                      required
                      maxLength={80}
                      defaultValue={
                        panel === "floor"
                          ? floor.name
                          : !floors.length
                            ? "Parter"
                            : ""
                      }
                      placeholder="np. Poddasze"
                    />
                  </label>
                  <label>
                    {panel === "floor" ? "Zmień podkład" : "Rzut budynku"} · PDF
                    do 32 MB lub JPG, PNG, WebP do 12 MB
                    <input
                      className={field}
                      type="file"
                      name="image"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        isPDF(
                          f?.type === "application/pdf" ||
                            !!f?.name.toLowerCase().endsWith(".pdf"),
                        );
                      }}
                      accept={accept + ",application/pdf,.pdf"}
                    />
                  </label>
                  {pdf && (
                    <label className="block">
                      Numer strony PDF
                      <input
                        name="page"
                        type="number"
                        defaultValue="1"
                        min="1"
                        required
                        className={field}
                      />
                      Zapiszemy tylko obraz wybranej strony. Kolejną dodaj jako
                      osobną kondygnację.
                    </label>
                  )}
                  {panel === "new" && (
                    <p className="text-muted-foreground">
                      Bez pliku utworzysz pusty plan z siatką.
                    </p>
                  )}
                  {panel === "floor" && (
                    <Button
                      disabled={busy}
                      type="button"
                      variant="destructive"
                      onClick={() => {
                        if (
                          confirm(
                            floors.length === 1 && floor.cabinet
                              ? "Usunąć ostatnią kondygnację razem z rozdzielnicą?"
                              : "Usunąć kondygnację z punktami i trasami?",
                          )
                        ) {
                          commit(removeFloor(floors, floor.id));
                          reset();
                          close();
                        }
                      }}
                    >
                      Usuń kondygnację
                    </Button>
                  )}
                </>
              )}
              <p className="text-xs text-muted-foreground">
                Po zastosowaniu zmian naciśnij „Zapisz” na górze ekranu.
              </p>
            </form>
          )}
        </AdminDrawer>
      )}
    </div>
  );
}



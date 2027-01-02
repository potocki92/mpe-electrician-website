"use client";
import { useRef, useState, useEffect, type PointerEvent } from "react";
import {
  locate,
  moveVertex,
  symbols,
  type Floor,
  type Mark,
  type XY,
  type Kind,
} from "@/lib/plan";
import { isOn, outlet } from "./simulation";
import { diagramIcon } from "./schematic";
import { PrivateImage } from "./media";

type Props = {
  technical: boolean;
  selectedRoom: string;
  original: boolean;
  simulation: boolean;
  inactive: string[];
  operate:(m:Mark)=>void;
  native:boolean; labels:boolean; lit:string[];
  project: string;
  floor: Floor;
  files: Map<string, File>;
  zoom: number;
  marks: Mark[];
  mode: "pan" | "point" | "route";
  kind: Kind;
  path: XY[];
  place: (p: XY) => void;
  edit: (m: Mark) => void;
  move: (m: Mark) => void;
};
export function Board({
  technical, selectedRoom, original, simulation, inactive, operate,native,labels,lit,
  project,
  floor,
  files,
  zoom,
  marks,
  mode,
  kind,
  path,
  place,
  edit,
  move,
}: Props) {
  const drawing = floor.drawing;
  const board = useRef<HTMLDivElement>(null);
  const suppress = useRef(false);
  const view = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    mark: Mark;
    index: number;
    x: number;
    y: number;
    id: number;
    moved: boolean;
  } | null>(null);
  const [preview, set] = useState<Mark>();
  const [width, resize] = useState(0);
  useEffect(() => {
    const el = view.current!;
    const observer = new ResizeObserver(() =>
      resize(
        Math.max(0, Math.min(el.clientWidth - 24, (el.clientHeight - 24) * floor.ratio)),
      ),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [floor.ratio]);
  const previous = useRef(zoom);
  useEffect(() => {
    const el = view.current!;
    const scale = zoom / previous.current;
    el.scrollLeft =
      (el.scrollLeft + el.clientWidth / 2) * scale - el.clientWidth / 2;
    el.scrollTop =
      (el.scrollTop + el.clientHeight / 2) * scale - el.clientHeight / 2;
    previous.current = zoom;
  }, [zoom]);
  const centered = useRef("");
  useEffect(() => {
    if (!selectedRoom) { centered.current = ""; return; }
    if (centered.current === selectedRoom || !board.current || !view.current) return;
    const points = floor.marks.filter(m=>m.room===selectedRoom).flatMap(m=>m.path);
    if (!points.length) return;
    const center = (axis: "x"|"y") => {
      const coords = points.map(p=>p[axis]);
      return (Math.min(...coords) + Math.max(...coords))/2;
    };
    const el = view.current;
    el.scrollLeft = center("x")*board.current.clientWidth - el.clientWidth/2 + 12;
    el.scrollTop = center("y")*board.current.clientHeight - el.clientHeight/2 + 12;
    centered.current = selectedRoom;
  }, [selectedRoom, floor, zoom]);
  const xy = (e: { clientX: number; clientY: number }) =>
    locate(e.clientX, e.clientY, board.current!.getBoundingClientRect());
  function shift(e: PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 4) d.moved = true;
    if (d.moved) return moveVertex(d.mark, d.index, xy(e));
  }
  const shown = marks.map((m) => (preview?.id === m.id ? preview : m));
  const colors=["#1662a5","#a33f85","#16815c","#bc650d","#7652b2","#ad3036","#087d95","#737a21"];
  const [routeId,selectRoute]=useState("");
  const line = (points: XY[], color: string, id: string, m?: Mark) => {
    const coords = points.map((p) => p.x * 1000 + "," + p.y * 1000).join(" ");
    return (
      <g key={id}>
        <polyline
          vectorEffect="non-scaling-stroke"
          points={coords}
          stroke="white"
          strokeWidth="3.5"
        />
        <polyline
          vectorEffect="non-scaling-stroke"
          points={coords}
          stroke={color}
          strokeWidth="2"
          strokeDasharray={m && !native ? undefined : "6 4"}
        />
        {m && !simulation && mode === "pan" && (
          <polyline
            vectorEffect="non-scaling-stroke"
            points={coords}
            stroke="transparent"
            strokeWidth="14"
            className="pointer-events-auto cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              selectRoute(m.id); edit(m);
            }}
          />
        )}
      </g>
    );
  };
  return (
    <div
      ref={view}
      className="flex min-h-0 flex-1 overflow-auto overscroll-contain bg-[#18191d] p-3"
      style={{
        backgroundImage: "radial-gradient(#393a40 1px,transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    >
      <div
        ref={board}
        style={{
          width: width * zoom,
          aspectRatio: floor.ratio,
          backgroundImage: floor.image
            ? undefined
            : "linear-gradient(#e9ebee 1px, transparent 1px),linear-gradient(90deg,#e9ebee 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
        className={
          "relative m-auto shrink-0 select-none self-start bg-white shadow-xl " +
          (mode === "pan" ? "" : "cursor-crosshair")
        }
        onClick={(e) => {
          if (!simulation && mode !== "pan") place(xy(e));
        }}
      >
        {drawing && !original ? (
          <img alt={floor.name} draggable={false} className="pointer-events-none absolute inset-0 size-full"
            src={"data:image/svg+xml;charset=utf-8," + encodeURIComponent(drawing.svg)} />
        ) : floor.image && (
          <div className="absolute inset-0 overflow-hidden">
          <div className="absolute" style={drawing ? {
            width: 100 / drawing.width + "%", height: 100 / drawing.height + "%",
            left: -100 * drawing.left / drawing.width + "%", top: -100 * drawing.top / drawing.height + "%"
          } : { inset: 0 }}>
          <PrivateImage
            key={floor.image}
            project={project}
            id={floor.image}
            file={files.get(floor.image)}
            alt={floor.name}
          />
          </div></div>
        )}
        <svg
          className="pointer-events-none absolute inset-0 size-full"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          fill="none"
          strokeLinejoin="round"
        >
          {shown
            .filter((m) => m.path.length > 1)
            .map((m) => line(m.path, simulation && inactive.includes(m.circuit)?"#94a3b8":m.circuit?colors[(Number(m.circuit.replace(/\D/g,""))||0)%colors.length]:symbols[m.kind][1], m.id, m))}
          {line(path, symbols[kind][1], "draft")}
        </svg>
        {shown.filter(m=>m.path.length===1 || (!simulation && (!native || m.id===routeId))).flatMap((m) =>
          m.path.map((p, i) => {
            const route = m.path.length > 1;
            const [label, color, code] = symbols[m.kind];
            const active=simulation && isOn(m,lit,inactive);
            const panel=simulation && (m.channels?.length||0)>1;
            const off = simulation && !panel && (inactive.includes(m.circuit) || (outlet(m)&&!active));
            const diagram = technical && !route;
            const size = diagram ? Math.max(17, Math.min(38, width * zoom / 42)) : drawing ? Math.max(12, Math.min(30, width * zoom / 54)) : undefined;
            return (
              <button
                key={m.id + i}
                type="button"
                aria-pressed={simulation && (outlet(m)||m.kind==="light") ? active : undefined}
                aria-label={panel ? "Panel · "+m.channels!.map(c=>c.name).join(" / ") :
                  (route ? "Trasa · " : "") +
                  label +
                  " " +
                  m.circuit +
                  " " +
                  m.room
                }
                style={{
                  left: p.x * 100 + "%",
                  top: p.y * 100 + "%",
                  backgroundColor: diagram ? "transparent" : off ? "#68727b" : color,
                  opacity: off ? 0.48 : 1,
                  boxShadow: active ? (outlet(m)?"0 0 0 2px #10b981":"0 0 15px 7px #ffc437") : diagram ? "none" : undefined,
                  filter: off ? "grayscale(1)" : undefined,
                  ...(size && !route ? {width:size,height:size,fontSize:Math.max(8,size*0.44),lineHeight:1,borderWidth:diagram ? 0 : 1} : {}),
                }}
                title={label+" · "+m.room+(m.circuit?" · Obwód "+m.circuit:"")}
                className={
                  "absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white text-[11px] font-bold text-white shadow-md " +
                  (mode === "pan" ? "touch-none " : "pointer-events-none ") +
                  (route
                    ? "size-3.5 after:absolute after:size-6"
                    : simulation && (m.channels?.length || m.kind==="light" || outlet(m)) ? "z-20 size-7" : "z-10 size-7")
                }
                onPointerDown={(e) => {
                  if (simulation || !e.isPrimary || e.button !== 0) return;
                  suppress.current = false;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  drag.current = {
                    mark: m,
                    index: i,
                    x: e.clientX,
                    y: e.clientY,
                    id: e.pointerId,
                    moved: false,
                  };
                }}
                onPointerMove={(e) => {
                  const next = shift(e);
                  if (next) set(next);
                }}
                onPointerUp={(e) => {
                  const next = shift(e);
                  if (next) {
                    suppress.current = true;
                    move(next);
                  }
                  drag.current = null;
                  set(undefined);
                }}
                onPointerCancel={() => {
                  drag.current = null;
                  set(undefined);
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (simulation) { operate(m); return; }
                  if (e.detail === 0 || !suppress.current) edit(m);
                  suppress.current = false;
                }}
              >
                {diagram ? <img draggable={false} src={diagramIcon(m)} style={{transform:"rotate("+(m.rotation||0)+"deg)"}} className="pointer-events-none size-full" alt="" /> : !route && code}
                {panel && <span className="pointer-events-none absolute -right-2 -top-2 rounded-full bg-zinc-900 px-1 text-[10px] font-bold text-white">{m.channels!.length}</span>}
                {labels && !route && (m.tag||m.circuit) && (!size || size >= 22) && (
                  <span className={"pointer-events-none absolute whitespace-nowrap rounded px-1 text-[10px] font-bold leading-tight "+(diagram?"top-[91%] bg-white/90 text-slate-800":"top-full mt-0.5 bg-black/80")}>
                    {m.tag||m.circuit}
                  </span>
                )}
              </button>
            );
          }),
        )}
        {path.map((p, i) => (
          <span
            key={i}
            style={{
              left: p.x * 100 + "%",
              top: p.y * 100 + "%",
              backgroundColor: symbols[kind][1],
            }}
            className="pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white"
          />
        ))}
      </div>
    </div>
  );
}



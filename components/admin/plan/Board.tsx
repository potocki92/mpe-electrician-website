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
import { PrivateImage } from "./media";

type Props = {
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
        Math.min(el.clientWidth - 24, (el.clientHeight - 24) * floor.ratio),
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
  const xy = (e: { clientX: number; clientY: number }) =>
    locate(e.clientX, e.clientY, board.current!.getBoundingClientRect());
  function shift(e: PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 4) d.moved = true;
    if (d.moved) return moveVertex(d.mark, d.index, xy(e));
  }
  const shown = marks.map((m) => (preview?.id === m.id ? preview : m));
  const line = (points: XY[], color: string, id: string, m?: Mark) => {
    const coords = points.map((p) => p.x * 1000 + "," + p.y * 1000).join(" ");
    return (
      <g key={id}>
        <polyline
          vectorEffect="non-scaling-stroke"
          points={coords}
          stroke="white"
          strokeWidth="5"
        />
        <polyline
          vectorEffect="non-scaling-stroke"
          points={coords}
          stroke={color}
          strokeWidth="3"
          strokeDasharray={m ? undefined : "6 4"}
        />
        {m && mode === "pan" && (
          <polyline
            vectorEffect="non-scaling-stroke"
            points={coords}
            stroke="transparent"
            strokeWidth="14"
            className="pointer-events-auto cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              edit(m);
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
          if (mode !== "pan") place(xy(e));
        }}
      >
        {floor.image && (
          <PrivateImage
            key={floor.image}
            project={project}
            id={floor.image}
            file={files.get(floor.image)}
            alt={floor.name}
          />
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
            .map((m) => line(m.path, symbols[m.kind][1], m.id, m))}
          {line(path, symbols[kind][1], "draft")}
        </svg>
        {shown.flatMap((m) =>
          m.path.map((p, i) => {
            const route = m.path.length > 1;
            const [label, color, code] = symbols[m.kind];
            return (
              <button
                key={m.id + i}
                type="button"
                aria-label={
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
                  backgroundColor: color,
                }}
                className={
                  "absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white text-[11px] font-bold text-white shadow-md " +
                  (mode === "pan" ? "touch-none " : "pointer-events-none ") +
                  (route
                    ? "size-3.5 after:absolute after:size-6"
                    : "z-10 size-7")
                }
                onPointerDown={(e) => {
                  if (!e.isPrimary || e.button !== 0) return;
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
                  if (e.detail === 0 || !suppress.current) edit(m);
                  suppress.current = false;
                }}
              >
                {!route && code}
                {!route && m.circuit && (
                  <span className="pointer-events-none absolute top-full mt-0.5 whitespace-nowrap rounded bg-black/80 px-1 text-[10px]">
                    {m.circuit}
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

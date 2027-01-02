export const symbols = {
  sensor:["Czujnik","#7c3aed","C"],riser:["Przepust","#477d87","P"],reserve:["Rezerwa","#64748b","R"],
  equipment:["Urządzenie","#475569","U"],air:["Wentylacja","#088576","W"],water:["Woda","#0369a1","H"],drain:["Kanalizacja","#854d0e","K"],heat:["Ogrzewanie","#be123c","CO"],
  socket: ["Gniazdo 230 V", "#0369a1", "G"],
  double: ["Gniazdo podwójne", "#0369a1", "2G"],
  switch: ["Łącznik", "#b45309", "Ł"],
  stairs: ["Łącznik schodowy", "#b45309", "ŁS"],
  cross: ["Łącznik krzyżowy", "#b45309", "ŁK"],
  light: ["Światło", "#b45309", "⊗"],
  feed: ["Wypust zasilający", "#c2410c", "W"],
  bell: ["Dzwonek", "#475569", "D"],
  push: ["Przycisk dzwonka", "#475569", "PD"],
  power: ["Siła 400 V", "#c2410c", "3F"],
  lan: ["Internet / TV", "#047857", "IT"],
  knx: ["KNX", "#7e22ce", "K"],
  alarm: ["Alarm / kamera", "#be123c", "A"],
  blinds: ["Rolety", "#475569", "R"],
  board: ["Rozdzielnica", "#18181b", "RG"],
  box: ["Puszka", "#854d0e", "P"],
} as const;
export type Kind = keyof typeof symbols;
// Keep legacy symbols readable without offering plumbing or HVAC tools.
export const kinds = (Object.keys(symbols) as Kind[]).filter(
  k => !["air", "water", "drain", "heat"].includes(k),
);
export type XY = { x: number; y: number };
export type Mark = {
  layer?:string; tag?:string; rotation?:number; units?:number;
  channels?:{name:string;ids:string[]}[];
  history?: { at: string; state: Stage }[];
  meters?: number;
  ai?: boolean;
  id: string;
  kind: Kind;
  path: XY[];
  room: string;
  circuit: string;
  height: string;
  note: string;
  photo?: string;
  wire: string;
};
export type Floor = {
  layers?:Record<string,string>;
  pricing?: Pricing;
  cabinet?: Cabinet;
  id: string;
  name: string;
  drawing?: { svg: string; left: number; top: number; width: number; height: number; labels: Record<string,string> };
  image?: string;
  ratio: number;
  marks: Mark[];
};
export function locate(
  x: number,
  y: number,
  r: { left: number; top: number; width: number; height: number },
): XY {
  const limit = (v: number) => Math.max(0, Math.min(1, v));
  return { x: limit((x - r.left) / r.width), y: limit((y - r.top) / r.height) };
}
export function moveVertex(mark: Mark, index: number, point: XY) {
  return { ...mark, path: mark.path.map((v, i) => (i === index ? point : v)) };
}
export function updateMark(
  floors: Floor[],
  floor: string,
  mark: Mark,
  remove = false,
) {
  return floors.map((f) => {
    if (f.id !== floor) return f;
    const marks = f.marks.filter((m) => m.id !== mark.id);
    return { ...f, marks: remove ? marks : [...marks, mark] };
  });
}
export function visible(m: Mark, hidden: Kind[], circuit: string) {
  return !hidden.includes(m.kind) && (!circuit || m.circuit === circuit);
}
export function assets(floors: Floor[]) {
  return new Set(
    floors
      .flatMap((f) => [f.image, ...f.marks.map((m) => m.photo)])
      .filter((v): v is string => !!v && !v.startsWith("pdf:")),
  );
}
export function planKey(project: string, id: string) {
  if (!/^[a-f0-9-]{36}\.(png|jpg|webp)$/.test(id))
    throw Error("Nieprawidłowy plik");
  return project + "/" + id;
}
export function planWrite(project: string, revision: number, floors: Floor[]) {
  return {
    project_id: project,
    revision: revision + 1,
    floors,
    updated_at: new Date().toISOString(),
  };
}

export type Device = {
  id: string;
  type: string;
  name: string;
  circuit: string;
  row: number;
  start: number;
  width: number;
};
export type Cabinet = { rows: number; cols: number; devices: Device[] };
export function fits(c: Cabinet, d: Device) {
  return (
    [d.row, d.start, d.width].every(Number.isInteger) &&
    d.row >= 0 &&
    d.row < c.rows &&
    d.start >= 0 &&
    d.width >= 1 &&
    d.start + d.width <= c.cols &&
    !c.devices.some(
      (a) =>
        a.id !== d.id &&
        a.row === d.row &&
        a.start < d.start + d.width &&
        d.start < a.start + a.width,
    )
  );
}
export function removeFloor(floors: Floor[], id: string) {
  const rest = floors.filter((f) => f.id !== id);
  if (floors[0]?.id === id && rest.length)
    rest[0] = {
      ...rest[0],
      cabinet: floors[0].cabinet,
      pricing: floors[0].pricing,
    };
  return rest;
}
export function inventory(f: Floor) {
  const counts = new Map<string, number>();
  for (const m of f.marks) {
    const key = JSON.stringify([
      m.path.length > 1 ? "trasa" : "punkt",
      symbols[m.kind][0],
      m.room,
      m.circuit,
    ]);
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return {
    floor: f.name,
    items: Array.from(counts, ([key, count]) => [...JSON.parse(key), count]),
  };
}
export const stages = [
  "Zaplanowane",
  "W trakcie",
  "Wykonane",
  "Do poprawy",
] as const;
export type Stage = (typeof stages)[number];
export const stage = (m: Mark) => m.history?.at(-1)?.state ?? stages[0];
export function progress(m: Mark, state: Stage): Mark {
  if (stage(m) === state) return m;
  return {
    ...m,
    history: [...(m.history || []), { state, at: new Date().toISOString() }],
  };
}
export type Pricing = Record<
  string,
  { labor: number; material: number; label?: string; skip?: boolean }
>;
export function quantities(floors: Floor[]) {
  const groups = new Map<
    string,
    { name: string; unit: string; qty: number; missing: number }
  >();
  function add(name: string, unit: string, qty: number) {
    const key = unit + " · " + name;
    const item = groups.get(key) || { name, unit, qty: 0, missing: 0 };
    item.qty += qty;
    if (!qty) item.missing++;
    groups.set(key, item);
  }
  for (const floor of floors)
    for (const m of floor.marks) {
      if (m.path.length === 1) add(symbols[m.kind][0], "pkt", 100*(m.units||1));
      else
        add(
          m.wire.trim() || "Trasa bez typu przewodu",
          "m",
          Math.round((m.meters || 0) * 100),
        );
    }
  for (const d of floors[0]?.cabinet?.devices || [])
    add(d.type + (d.name ? " · " + d.name : ""), "szt.", 100);
  return Array.from(groups, ([key, item]) => ({ key, ...item }));
}
export function estimate(floors: Floor[], rates: Pricing) {
  const items: { name: string; qty: number; unit: string; price: number }[] =
    [];
  let incomplete = 0,
    labor = 0,
    materials = 0;
  for (const { key, name, unit, qty, missing } of quantities(floors)) {
    const rate = rates[key];
    if (rate?.skip) continue;
    if (
      missing ||
      !rate ||
      !(rate.labor || rate.material) ||
      ![rate.labor, rate.material].every(
        (n) => Number.isSafeInteger(n) && n >= 0 && n <= 100000000,
      )
    ) {
      incomplete++;
      continue;
    }
    if (rate.labor) {
      labor += Math.round((qty * rate.labor) / 100);
      items.push({ name: "Robocizna · " + name, unit, qty, price: rate.labor });
    }
    if (rate.material) {
      materials += Math.round((qty * rate.material) / 100);
      items.push({
        name: rate.label || name,
        unit: unit === "pkt" ? "kpl." : unit,
        qty,
        price: rate.material,
      });
    }
  }
  return { items, incomplete, labor, materials };
}


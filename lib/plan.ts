export const symbols = {
  socket: ["Gniazdo 230 V", "#0369a1", "G"],
  double: ["Gniazdo podwójne", "#0369a1", "2G"],
  switch: ["Łącznik", "#b45309", "Ł"],
  stairs: ["Łącznik schodowy", "#b45309", "ŁS"],
  cross: ["Łącznik krzyżowy", "#b45309", "ŁK"],
  light: ["Światło", "#b45309", "⊗"],
  power: ["Siła 400 V", "#c2410c", "3F"],
  lan: ["Internet / TV", "#047857", "IT"],
  knx: ["KNX", "#7e22ce", "K"],
  alarm: ["Alarm / kamera", "#be123c", "A"],
  blinds: ["Rolety", "#475569", "R"],
  board: ["Rozdzielnica", "#18181b", "RG"],
  box: ["Puszka", "#854d0e", "P"],
} as const;
export type Kind = keyof typeof symbols;
export const kinds = Object.keys(symbols) as Kind[];
export type XY = { x: number; y: number };
export type Mark = {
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
  id: string;
  name: string;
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
      .filter((v): v is string => !!v),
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

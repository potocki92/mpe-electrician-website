import { stage, stages, symbols, type Floor, type Stage } from "./plan";
export type Task = {
  id: string;
  floor: string;
  label: string;
  stamp: string;
  base: Stage;
  events: { state: Stage; at: string }[];
};
export type Pack = {
  project: string;
  label: string;
  revision: number;
  token: string;
  tasks: Task[];
};
export const offlineKey = (id: string) => "mpe:work:v1:" + id;
export function prepare(
  project: string,
  label: string,
  revision: number,
  floors: Floor[],
): Pack {
  return {
    project,
    label,
    revision,
    token: crypto.randomUUID(),
    tasks: floors.flatMap((f) =>
      f.marks.map((m, i) => ({
        id: m.id,
        floor: f.name,
        label: [
          "#" + (i + 1),
          m.room,
          m.circuit,
          m.path.length === 1 ? symbols[m.kind][0] : "Trasa " + m.wire,
        ]
          .filter(Boolean)
          .join(" · "),
        stamp: m.history?.at(-1)?.at || "",
        base: stage(m),
        events: [],
      })),
    ),
  };
}
export function compare(pack: Pack, floors: Floor[]) {
  const current = new Map(
    floors.flatMap((f) => f.marks.map((m) => [m.id, m] as const)),
  );
  return pack.tasks
    .filter((t) => t.events.length)
    .map((t) => {
      const m = current.get(t.id);
      const state = t.events.at(-1)!.state;
      const remote = m ? stage(m) : undefined;
      const conflict =
        !m ||
        (state !== remote &&
          (t.base !== remote || t.stamp !== (m.history?.at(-1)?.at || "")));
      return { t, state, remote, conflict };
    });
}
export function merge(
  pack: Pack,
  floors: Floor[],
  choices: Record<string, "local" | "server">,
) {
  const edits = new Map<string, Task>();
  for (const { t, remote, conflict, state } of compare(pack, floors)) {
    if (conflict && !choices[t.id]) throw Error("Rozstrzygnij każdą różnicę.");
    if (conflict && choices[t.id] === "server") continue;
    if (!remote) throw Error("Punkt został usunięty.");
    if (
      t.events.some(
        (e) => !stages.includes(e.state) || !Number.isFinite(Date.parse(e.at)),
      )
    )
      throw Error("Błędny status lub data.");
    if (
      remote === state &&
      floors.some((f) =>
        f.marks.some(
          (m) => m.id === t.id && m.history?.at(-1)?.at === t.events.at(-1)?.at,
        ),
      )
    )
      continue;
    edits.set(t.id, t);
  }
  return floors.map((f) => ({
    ...f,
    marks: f.marks.map((m) => {
      const t = edits.get(m.id);
      return t
        ? {
            ...m,
            history: [
              ...(m.history || []),
              ...t.events.map(({ state, at }) => ({ state, at })),
            ],
          }
        : m;
    }),
  }));
}

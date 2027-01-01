"use client";
import { AdminDrawer } from "../AdminDrawer";
import { Handoff } from "../Nuna";
import { type Floor, inventory, stage } from "@/lib/plan";
export function Assistant({
  floors,
  floor,
  close,
}: {
  floors: Floor[];
  floor: Floor;
  close: () => void;
}) {
  const rows = inventory(floor).items.map(
    (item) =>
      item.slice(0, -1).filter(Boolean).join(" · ") + " × " + item.at(-1),
  );
  const report = [
    "MPE · bieżący plan · " + floor.name,
    "Wykonano " +
      floor.marks.filter((m) => stage(m) === "Wykonane").length +
      "/" +
      floor.marks.length,
    "Do poprawy " + floor.marks.filter((m) => stage(m) === "Do poprawy").length,
    ...rows,
    "Aparaty w projekcie",
    ...(floors[0]?.cabinet?.devices || []).map((d) =>
      [d.type, d.circuit, d.width + " M"].join(" · "),
    ),
  ].join("\n");
  return (
    <AdminDrawer open title="Nuna AI" description={floor.name} onClose={close}>
      <div className="space-y-4">
        <p className="text-sm">
          Zestawienie zawiera opisy pomieszczeń i obwodów. Rzuty i zdjęcia
          pozostają w aplikacji. Jeśli chcesz omówić rzut, dołącz go
          samodzielnie w ChatGPT.
        </p>
        <Handoff text={report} />
        <h3 className="font-semibold">Zestawienie piętra</h3>
        {rows.map((x, i) => (
          <p key={i}>{x}</p>
        ))}
        {!rows.length && <p>Brak punktów i tras.</p>}
      </div>
    </AdminDrawer>
  );
}

"use strict";
const prefix = "mpe:work:v1:",
  stages = ["Zaplanowane", "W trakcie", "Wykonane", "Do poprawy"];
const el = (id) => document.getElementById(id);
const state = (t) => t.events.at(-1)?.state || t.base;
const read = (id) => JSON.parse(localStorage.getItem(prefix + id) || "null");
function online() {
  el("net").textContent = navigator.onLine ? "Z SIECIĄ" : "BEZ SIECI";
  el("sync").hidden = !navigator.onLine;
  el("sync").style.display = navigator.onLine ? "block" : "none";
}
function load() {
  try {
    const packs = Object.keys(localStorage)
      .filter((k) => k.startsWith(prefix))
      .map((k) => read(k.slice(prefix.length)))
      .filter(Boolean);
    const p = el("project"),
      id = p.value || location.hash.slice(1);
    p.replaceChildren(
      ...packs.map((pack) => new Option(pack.label, pack.project)),
    );
    if (packs.some((pack) => pack.project === id)) p.value = id;
    p.hidden = !packs.length;
    el("work").hidden = !packs.length;
    el("error").textContent = packs.length
      ? ""
      : "Brak list na tym urządzeniu. W panelu otwórz plan instalacji i wybierz Offline.";
    if (packs.length) render();
  } catch {
    el("error").textContent =
      "Nie udało się odczytać lokalnej listy. Sprawdź ustawienia pamięci przeglądarki.";
  }
}
async function mutate(pack, change) {
  try {
    const key = prefix + pack.project;
    await navigator.locks.request(key, () => {
      const current = read(pack.project);
      if (!current || current.token !== pack.token)
        throw Error("Lista zmieniła się w innej karcie. Powtórz operację.");
      if (change(current) === false) localStorage.removeItem(key);
      else {
        current.token = crypto.randomUUID();
        localStorage.setItem(key, JSON.stringify(current));
      }
    });
    load();
  } catch (e) {
    load();
    el("error").textContent = "Nie zapisano zmiany. " + e.message;
    el("error").scrollIntoView();
  }
}
function render() {
  const pack = read(el("project").value);
  if (!pack) return load();
  const tasks = pack.tasks,
    done = tasks.filter((t) => state(t) === stages[2]).length;
  el("done").max = tasks.length || 1;
  el("done").value = done;
  el("summary").textContent =
    done +
    " z " +
    tasks.length +
    " wykonanych · " +
    Math.round((done * 100) / (tasks.length || 1)) +
    "% · wersja " +
    pack.revision;
  el("pending").textContent =
    "Do synchronizacji: " + tasks.filter((t) => t.events.length).length;
  el("sync").href =
    "/admin/plan?project=" + encodeURIComponent(pack.project) + "#offline";
  const floor = el("floor"),
    previous = floor.value;
  floor.replaceChildren(
    new Option("Wszystkie piętra", ""),
    ...[...new Set(tasks.map((t) => t.floor))].map(
      (name) => new Option(name, name),
    ),
  );
  floor.value = previous;
  if (floor.selectedIndex < 0) floor.selectedIndex = 0;
  const rows = el("rows"),
    query = el("search").value.trim().toLowerCase();
  rows.replaceChildren();
  for (const task of tasks) {
    if (
      (floor.value && floor.value !== task.floor) ||
      (el("stage").value && el("stage").value !== state(task)) ||
      !task.label.toLowerCase().includes(query)
    )
      continue;
    const card = document.createElement("article"),
      title = document.createElement("small"),
      buttons = document.createElement("div");
    title.textContent =
      task.floor + (task.events.length ? " · Zapisano lokalnie" : "");
    card.append(title, task.label, buttons);
    for (const s of stages) {
      const button = document.createElement("button");
      button.textContent = s;
      button.setAttribute("aria-pressed", String(s === state(task)));
      button.onclick = () => {
        if (s !== state(task))
          mutate(pack, (p) => {
            p.tasks
              .find((t) => t.id === task.id)
              .events.push({ state: s, at: new Date().toISOString() });
          });
      };
      buttons.append(button);
    }
    rows.append(card);
  }
  el("count").textContent = "Widoczne pozycje: " + rows.childElementCount;
  el("remove").onclick = () => {
    if (
      confirm(
        tasks.some((t) => t.events.length)
          ? "Trwale usunąć niewysłane zmiany i kopię z tego urządzenia?"
          : "Usunąć kopię z urządzenia?",
      )
    )
      mutate(pack, () => false);
  };
}
el("stage").replaceChildren(
  new Option("Wszystkie statusy", ""),
  ...stages.map((s) => new Option(s, s)),
);
for (const id of ["floor", "stage", "search"]) el(id).oninput = render;
el("project").onchange = () => {
  el("floor").value = el("stage").value = el("search").value = "";
  render();
};
for (const event of ["storage", "pageshow"]) addEventListener(event, load);
for (const event of ["online", "offline"]) addEventListener(event, online);
online();
load();

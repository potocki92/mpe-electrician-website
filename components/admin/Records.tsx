"use client";
import { useState, type FormEvent } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Plus, ChevronRight, ArrowLeft } from "lucide-react";
import { AdminDrawer } from "./AdminDrawer";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { stages, type Workspace } from "@/lib/crm";
import { related, period } from "@/lib/work";
import type { Lead } from "@/types/domain";

const InlinePlan = dynamic(() => import("./plan/PlanWorkspace").then(m => m.InlinePlan), {
  loading: () => <p role="status">Otwieram plan…</p>,
});
const field =
  "mt-1 block w-full min-w-0 rounded-xl border bg-background px-3 py-3 text-base [color-scheme:dark]";
const card = "rounded-2xl border bg-card p-4 sm:p-5 break-words";
const clients = "/admin?view=clients",
  projects = "/admin?view=projects";
const clientUrl = (id: string) => clients + "&id=" + id;
const projectUrl = (id: string) => projects + "&id=" + id;
const stageOptions = Object.entries(stages).map(([v, label]) => (
  <option key={v} value={v}>
    {label}
  </option>
));
type Props = { data: Workspace; leads: Lead[]; refresh: () => Promise<void> };
export function Records({ data, leads, refresh }: Props) {
  const params = useSearchParams(),
    router = useRouter();
  const isClient = params.get("view") === "clients";
  const base = isClient ? clients : projects;
  const from = isClient || params.has("id") ? null : params.get("from"),
    id = params.get("id");
  const source = leads.find((l) => l.id === from && !l.deleted_at);
  const project = !isClient
    ? data.projects.find(
        (p) => p.id === (id || "") || (!!from && p.lead_id === from),
      )
    : undefined;
  const ownerId = isClient
    ? id
    : project?.client_id || (!from ? params.get("client") : null);
  const owner = data.clients.find((c) => c.id === ownerId);
  const linked = leads.find((l) => l.id === project?.lead_id && !l.deleted_at);
  const [edit, setEdit] = useState(false);
  const [query, search] = useState("");
  const [stage, filter] = useState(params.get("stage") || "");
  const [busy, lock] = useState(false),
    [dirty, change] = useState(false);
  const [problem, fail] = useState("");
  const [choice, choose] = useState(owner?.id || "");
  const matches = (...parts: string[]) =>
    parts
      .join(" ")
      .toLocaleLowerCase("pl")
      .includes(query.trim().toLocaleLowerCase("pl"));
  const sorted = [...data.clients].sort((a, b) =>
    a.name.localeCompare(b.name, "pl"),
  );
  const names = new Map(sorted.map((c) => [c.id, c.name]));
  const people = sorted.filter((c) => matches(c.name, c.phone, c.email));
  const items = data.projects
    .filter((p) =>
      isClient
        ? p.client_id === id
        : (!stage || p.stage === stage) &&
          matches(p.title, p.address, names.get(p.client_id) || ""),
    )
    .sort((a, b) => a.title.localeCompare(b.title, "pl"));
  const similar = source ? sorted.filter((c) => related(c, source)) : [];
  const creating = !!source && !project;
  const open = edit || creating || (!id && !from && params.has("new"));
  const close = () =>
    edit
      ? setEdit(false)
      : router.replace(
          from ? "/admin?lead=" + from : owner ? clientUrl(owner.id) : base,
        );
  const label = isClient
    ? owner
      ? "Edytuj klienta"
      : "Dodaj klienta"
    : project
      ? "Edytuj projekt"
      : creating
        ? "Projekt ze zgłoszenia"
        : "Nowy projekt";

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = new FormData(e.currentTarget);
    const read = (key: string) => String(form.get(key) || "").trim();
    const person = {
      name: read("name"),
      phone: read("phone"),
      email: read("email"),
    };
    const notes = read("notes"),
      title = read("title"),
      address = read("address");
    if (((isClient || !choice) && !person.name) || (!isClient && !title)) {
      fail("Uzupełnij wymagane pola.");
      return;
    }
    const db = createClient();
    lock(true);
    fail("");
    let saved = "";
    try {
      saved = await saveRecord(db, {
        sourceId: creating ? source.id : undefined,
        choice,
        person,
        title,
        address,
        notes,
        isClient,
        target: isClient ? owner?.id : project?.id,
        stage: read("stage"),
      });
      change(false);
      await refresh();
      setEdit(false);
      router.replace(saved);
    } catch (err) {
      if (saved) {
        window.location.replace(saved);
        return;
      }
      fail(
        (err as { code?: string })?.code === "23505"
          ? "Zgłoszenie ma już projekt. Odśwież panel."
          : "Zapis nie powiódł się. Sprawdź dane i połączenie.",
      );
    } finally {
      lock(false);
    }
  }
  const projectList = (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((p) => (
        <Link
          className={card + " hover:border-primary/60"}
          key={p.id}
          href={projectUrl(p.id)}
        >
          <div className="flex items-center justify-between text-xs text-primary">
            {stages[p.stage]}
            <ChevronRight size={16} />
          </div>
          <h3 className="mt-3 font-semibold">{p.title}</h3>
          <p className="text-sm text-muted-foreground">
            {names.get(p.client_id)} · {p.address || "Adres do ustalenia"}
          </p>
        </Link>
      ))}
      {!items.length && (
        <p className="text-sm text-muted-foreground">
          Brak projektów w tym widoku.
        </p>
      )}
    </div>
  );
  if ((from && !source && !project) || (id && !(isClient ? owner : project)))
    return <Link href={base}>Nie znaleziono wpisu. Wróć do listy</Link>;
  if (!isClient && !data.clients.length && !source)
    return (
      <div className={card}>
        <p className="mb-4">
          Zacznij od dodania klienta lub otwórz zgłoszenie, żeby utworzyć
          klienta i projekt razem.
        </p>
        <Button asChild>
          <Link href={clients + "&new=1"}>Dodaj klienta</Link>
        </Button>{" "}
        <Button variant="outline" asChild>
          <Link href="/admin?view=leads">Zgłoszenia</Link>
        </Button>
      </div>
    );
  return (
    <>
      {project || (isClient && owner) ? (
        <>
          <Link
            className="flex items-center gap-2 text-sm text-muted-foreground"
            href={base}
          >
            <ArrowLeft size={16} />
            Powrót do listy
          </Link>
          <article className={card}>
            <div className="flex items-start justify-between gap-3">
              <h2 className="min-w-0 text-xl font-semibold">
                {project?.title || owner?.name}
              </h2>
              <Button
                variant="outline"
                onClick={() => {
                  fail("");
                  change(false);
                  setEdit(true);
                }}
              >
                Edytuj
              </Button>
            </div>
            {project && (
              <p className="mb-3 text-sm text-primary">
                {stages[project.stage]} · {project.address}
              </p>
            )}
            {owner && (
              <div className="flex flex-wrap gap-3 text-sm">
                {project && (
                  <Link
                    className="text-primary underline"
                    href={clientUrl(owner.id)}
                  >
                    {owner.name}
                  </Link>
                )}
                {owner.phone && (
                  <a href={"tel:" + owner.phone}>{owner.phone}</a>
                )}
                {owner.email && (
                  <a
                    className="min-w-0 break-all"
                    href={"mailto:" + owner.email}
                  >
                    {owner.email}
                  </a>
                )}
              </div>
            )}
            <p className="mt-4 whitespace-pre-wrap text-sm text-muted-foreground">
              {project ? project.notes : owner?.notes}
            </p>
            {project && (
              <InlinePlan key={project.id} id={project.id} />
            )}
            {project && (
              <div className="mt-3 flex flex-wrap gap-2">
                <Button asChild variant="outline"><Link href={"/admin/realizacja?project="+project.id}>Magazyn i zakupy</Link></Button>
                <Button asChild variant="outline"><Link href={"/admin/realizacja?tab=schedule&project="+project.id}>Harmonogram</Link></Button>
              </div>
            )}
            {linked && (
              <>
                <Link
                  className="mt-4 block text-primary"
                  href={"/admin?lead=" + linked.id}
                >
                  Zgłoszenie i korespondencja →
                </Link>
                {data.jobs
                  .filter(
                    (j) => j.lead_id === linked.id && j.state !== "cancelled",
                  )
                  .map((j) => (
                    <Link
                      key={j.id}
                      className="mt-3 block border-t pt-3 text-sm"
                      href="/admin/kalendarz"
                    >
                      {period(j)} · {j.title}
                    </Link>
                  ))}
              </>
            )}
          </article>
          {isClient && owner && (
            <>
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">Projekty klienta</h2>
                <Button asChild>
                  <Link href={projects + "&new=1&client=" + owner.id}>
                    <Plus />
                    Dodaj projekt
                  </Link>
                </Button>
              </div>
              {projectList}
            </>
          )}
        </>
      ) : (
        <>
          <div className="flex flex-wrap items-end gap-3">
            <input
              aria-label="Szukaj"
              placeholder={
                isClient
                  ? "Nazwisko, telefon lub e-mail"
                  : "Projekt, adres lub klient"
              }
              className={field + " flex-1 basis-52"}
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            {!isClient && (
              <select
                aria-label="Status"
                className={field + " sm:w-auto"}
                value={stage}
                onChange={(e) => filter(e.target.value)}
              >
                <option value="">Wszystkie statusy</option>
                {stageOptions}
              </select>
            )}
            <Button asChild className="h-12">
              <Link href={base + "&new=1"}>
                <Plus />
                {isClient ? "Dodaj klienta" : "Nowy projekt"}
              </Link>
            </Button>
          </div>
          {isClient ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {people.map((c) => (
                <Link
                  key={c.id}
                  href={clientUrl(c.id)}
                  className={card + " hover:border-primary/60"}
                >
                  <h2 className="font-semibold">{c.name}</h2>
                  <p className="text-sm text-muted-foreground">
                    {c.phone || c.email || "Brak kontaktu"}
                  </p>
                  <p className="mt-3 text-xs text-primary">
                    Projekty ·{" "}
                    {data.projects.filter((p) => p.client_id === c.id).length}
                  </p>
                </Link>
              ))}
              {!people.length && (
                <p>Brak klientów. Dodaj wpis lub utwórz kartę ze zgłoszenia.</p>
              )}
            </div>
          ) : (
            projectList
          )}
        </>
      )}
      {open && (
        <AdminDrawer
          open
          onClose={close}
          title={label}
          description={creating ? source.name : "Prywatna karta MPE"}
          dirty={dirty}
          busy={busy}
          footer={
            <Button
              form="record"
              type="submit"
              disabled={busy}
              className="h-12 w-full"
            >
              {busy
                ? "Zapisywanie…"
                : creating && !choice
                  ? "Utwórz klienta i projekt"
                  : "Zapisz"}
            </Button>
          }
        >
          <form
            id="record"
            onSubmit={save}
            onChange={() => change(true)}
            className="space-y-4 text-sm [&_label]:block"
          >
            {!isClient && !project && (
              <label>
                Klient
                <select
                  required={!creating}
                  value={choice}
                  onChange={(e) => choose(e.target.value)}
                  className={field}
                >
                  <option value="">
                    {creating ? "Nowy klient" : "Wybierz klienta"}
                  </option>
                  {sorted.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} · {c.phone || c.email}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {creating && !choice && !!similar.length && (
              <p className="text-primary">
                Podobny kontakt w bazie –{" "}
                {similar.map((c) => c.name).join(", ")}. Możesz wybrać go
                powyżej.
              </p>
            )}
            {(isClient || (creating && !choice)) && (
              <>
                <label>
                  Imię i nazwisko lub firma *
                  <input
                    required
                    maxLength={200}
                    className={field}
                    name="name"
                    defaultValue={owner?.name || source?.name}
                  />
                </label>
                <label>
                  Telefon
                  <input
                    type="tel"
                    maxLength={50}
                    className={field}
                    name="phone"
                    defaultValue={owner?.phone || source?.phone}
                  />
                </label>
                <label>
                  E-mail
                  <input
                    type="email"
                    maxLength={320}
                    className={field}
                    name="email"
                    defaultValue={owner?.email || source?.email}
                  />
                </label>
              </>
            )}
            {!isClient && (
              <>
                <label>
                  Nazwa projektu *
                  <input
                    required
                    maxLength={200}
                    className={field}
                    name="title"
                    defaultValue={
                      project?.title ??
                      source?.service_names?.join(", ").slice(0, 200)
                    }
                  />
                </label>
                <label>
                  Adres inwestycji
                  <input
                    className={field}
                    name="address"
                    maxLength={400}
                    defaultValue={project?.address ?? source?.location ?? ""}
                  />
                </label>
                {!creating && (
                  <label>
                    Status
                    <select
                      className={field}
                      name="stage"
                      defaultValue={project?.stage || "estimate"}
                    >
                      {stageOptions}
                    </select>
                  </label>
                )}
              </>
            )}
            <label>
              Notatki
              <textarea
                className={field}
                name="notes"
                rows={4}
                maxLength={4000}
                defaultValue={isClient ? owner?.notes : project?.notes}
              />
            </label>
            {problem && (
              <p role="alert" className="text-red-400">
                {problem}
              </p>
            )}
          </form>
        </AdminDrawer>
      )}
    </>
  );
}

export async function saveRecord(
  db: ReturnType<typeof createClient>,
  {
    sourceId,
    choice,
    person,
    title,
    address,
    notes,
    isClient,
    target,
    stage,
  }: {
    sourceId?: string;
    choice: string;
    person: { name: string; phone: string; email: string };
    title: string;
    address: string;
    notes: string;
    isClient: boolean;
    target?: string;
    stage: string;
  },
) {
  if (sourceId) {
    const { data, error } = await db.rpc("mpe_convert_lead", {
      p_lead: sourceId,
      p_client: choice || null,
      p_name: person.name,
      p_phone: person.phone,
      p_email: person.email,
      p_title: title,
      p_address: address,
      p_notes: notes,
    });
    if (error) throw error;
    return projectUrl(data);
  } else {
    const table = db.from(isClient ? "mpe_clients" : "mpe_projects");
    const values = isClient
      ? { ...person, notes }
      : { title, address, stage: stage, notes };

    const request = target
      ? table.update(values).eq("id", target)
      : table.insert(isClient ? values : { ...values, client_id: choice });
    const { data, error } = await request.select("id").single();
    if (error) throw error;
    return (isClient ? clients : projects) + "&id=" + data.id;
  }
}


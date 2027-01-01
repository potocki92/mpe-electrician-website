"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { createClient } from "@/lib/supabase/client";
import type { Floor } from "@/lib/plan";
import { Editor } from "@/components/admin/plan/Editor";

import { InstallationView } from "@/components/admin/plan/InstallationView";

function Plan({ id }: { id: string }) {
  const source = useSearchParams().get("source") === "e2";
  const { user, isLoading } = useAdminAuth();
  const [data, set] = useState<{
    name: string;
    floors: Floor[];
    revision: number;
  }>();
  const [failed, fail] = useState(false);
  useEffect(() => {
    if (!user) return;
    let active = true;
    const db = createClient();
    async function load() {
      try {
        const [p, d] = await Promise.all([
          db.from("mpe_projects").select("title").eq("id", id).single(),
          db
            .from("mpe_installation_plans")
            .select("revision,floors")
            .eq("project_id", id)
            .maybeSingle(),
        ]);
        if (!p.data || d.error) throw Error();
        if (active)
          set({
            name: p.data.title,
            revision: d.data?.revision || 0,
            floors: d.data?.floors || [],
          });
      } catch {
        if (active) fail(true);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [id, user]);
  if (failed || (!user && !isLoading))
    return (
      <div className="p-8">
        Nie udało się otworzyć planu.{" "}
        <Link className="text-primary" href="/admin?view=projects">
          Wróć do projektów
        </Link>
      </div>
    );
  if (!data || !user) return <p className="p-8">Otwieram plan…</p>;
  if (id === "b400cd1b-4723-4c43-8881-3bc7a9c440ee" && !source)
    return <InstallationView project={id} />;
  return <Editor project={id} initial={data} />;
}
function Selected() {
  const id = useSearchParams().get("project") || "";
  return <Plan key={id} id={id} />;
}
export default function Page() {
  return (
    <Suspense fallback={<p>Otwieram plan…</p>}>
      <Selected />
    </Suspense>
  );
}


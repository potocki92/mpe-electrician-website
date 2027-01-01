"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { PlanWorkspace } from "@/components/admin/plan/PlanWorkspace";

function Plan({ id }: { id: string }) {
  const { user, isLoading } = useAdminAuth();
  const source = useSearchParams().get("source");
  if (isLoading || !user) return <p className="p-8">Otwieram plan…</p>;
  return <PlanWorkspace id={id} startEditor={source==="e2"} />;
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



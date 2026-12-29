"use client";
import { useConsent } from "@/context/ConsentContext";
import { Button } from "@/components/ui/button";

export function ConsentSettings() {
  const { status, accept, decline } = useConsent();
  return <section id="ustawienia-analityki" className="scroll-mt-24 rounded-xl border border-border bg-card p-5 space-y-3">
    <h2 className="font-semibold text-lg text-foreground">Ustawienia analityki</h2>
    <p className="text-sm text-muted-foreground">Analityka mierzy odsłony i interakcje, z wykorzystaniem identyfikatora sesji i przybliżonych danych geograficznych. Formularz kontaktowy działa niezależnie od tego wyboru.</p>
    <p role="status" className="text-sm">Aktualnie: <strong>{status === "granted" ? "włączona" : status === "denied" ? "wyłączona" : "brak decyzji"}</strong></p>
    <div className="flex flex-wrap gap-2">
      <Button type="button" disabled={status === "granted"} onClick={accept}>Włącz analitykę</Button>
      <Button type="button" variant="outline" disabled={status === "denied"} onClick={() => { decline(); window.location.reload(); }}>Wyłącz analitykę</Button>
    </div>
  </section>;
}

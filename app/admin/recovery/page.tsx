"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { KeyRound, Mail } from "lucide-react";
import { Brand } from "@/components/layout/brand/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isAdminOwner } from "@/lib/auth/admin-owner";
import { createClient } from "@/lib/supabase/client";

type Stage = "checking" | "request" | "password" | "done";

export default function RecoverAdminPassword() {
  const [stage, setStage] = useState<Stage>("checking");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    const check = async () => {
      try {
        // The cookie-based Supabase SDK handles the PKCE recovery code.
        // Never trust the query string, client-supplied identity or cached session.
        const { data: { user }, error } = await createClient().auth.getUser();
        if (!active) return;
        setStage(!error && isAdminOwner(user) ? "password" : "request");
      } catch {
        if (active) setStage("request");
      }
    };
    void check();
    return () => { active = false; };
  }, []);

  const sendRecovery = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError("");
    setMessage("");
    setBusy(true);
    try {
      const expected = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase();
      if (expected && email.trim().toLowerCase() === expected) {
        const { error } = await createClient().auth.resetPasswordForEmail(expected, {
          redirectTo: window.location.origin + "/admin/recovery",
        });
        if (error) throw error;
      }
      setMessage("Jeśli podany adres należy do właściciela, otrzymasz wiadomość z linkiem. Otwórz ją w tej samej przeglądarce. Sprawdź również spam.");
    } catch {
      setError("Nie udało się wysłać wiadomości. Odczekaj chwilę i spróbuj ponownie.");
    } finally { setBusy(false); }
  };

  const updatePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setMessage("");
    setError("");
    if (password.length < 12 || password !== confirmation) {
      setError("Hasło musi mieć co najmniej 12 znaków, a oba pola muszą być identyczne.");
      return;
    }
    setBusy(true);
    try {
      const supabase = createClient();
      const { data: { user }, error: verifyError } = await supabase.auth.getUser();
      if (verifyError || !isAdminOwner(user)) {
        setStage("request");
        setError("Sesja wygasła. Wyślij nowy link odzyskiwania.");
        return;
      }
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) throw updateError;
      setPassword("");
      setConfirmation("");
      setStage("done");
      // Revoke refresh tokens and end the recovery session.
      const { error: signOutError } = await supabase.auth.signOut({ scope: "global" });
      if (signOutError) setMessage("Hasło zostało zmienione, ale nie udało się zakończyć sesji. Wyloguj się z panelu ręcznie.");
    } catch {
      setError("Nie udało się zapisać hasła. Sesja mogła wygasnąć. Spróbuj ponownie lub wyślij nowy link.");
    } finally { setBusy(false); }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-background p-4">
      <section className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Brand />
          <h1 className="text-2xl font-bold">Odzyskiwanie hasła</h1>
          <p className="text-sm text-muted-foreground">Panel właściciela MPE</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
          {stage === "checking" && <p role="status">Sprawdzanie sesji…</p>}
          {stage === "request" && (
            <form onSubmit={sendRecovery} className="space-y-4">
              <label htmlFor="recovery-email" className="block text-sm font-medium">Adres e-mail administratora</label>
              <Input id="recovery-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required disabled={busy} />
              <Button type="submit" className="w-full" disabled={busy || !email}>
                <Mail className="mr-2 h-4 w-4" />{busy ? "Wysyłanie…" : "Wyślij link odzyskiwania"}
              </Button>
            </form>
          )}
          {stage === "password" && (
            <form onSubmit={updatePassword} className="space-y-4">
              <label htmlFor="new-password" className="block text-sm font-medium">Nowe hasło (min. 12 znaków)</label>
              <Input id="new-password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={12} required disabled={busy} />
              <label htmlFor="confirm-password" className="block text-sm font-medium">Powtórz nowe hasło</label>
              <Input id="confirm-password" type="password" autoComplete="new-password" value={confirmation} onChange={(e) => setConfirmation(e.target.value)} minLength={12} required disabled={busy} />
              <Button type="submit" disabled={busy || password.length < 12 || password !== confirmation} className="w-full">
                <KeyRound className="mr-2 h-4 w-4" />{busy ? "Zapisywanie…" : "Ustaw nowe hasło"}
              </Button>
            </form>
          )}
          {stage === "done" && <p role="status" className="font-medium">Hasło zostało zmienione. Możesz się zalogować nowym hasłem.</p>}
          {message && <p role="status" className="text-sm text-muted-foreground">{message}</p>}
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        </div>
        <div className="text-center"><Link href="/admin/login" className="text-sm text-muted-foreground hover:text-primary">Powrót do logowania</Link></div>
      </section>
    </main>
  );
}

"use client";

import { Notifications } from "./Notifications";
import { Home, LogOut, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand/ui";
import { Button } from "@/components/ui/button";

interface AdminHeaderProps { refresh?:()=>void; onLogout: () => void; }
export function AdminHeader({ onLogout, refresh }: AdminHeaderProps) {
  return <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-xl">
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
      <Link href="/admin" className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-primary" aria-label="MPE – panel administracyjny">
        <BrandLogo className="size-10 shrink-0 [&_img]:size-10 [&_img]:object-contain" />
        <div className="min-w-0"><p className="font-bold leading-tight tracking-wide">MPE <span className="font-normal text-muted-foreground">/</span> Admin</p><p className="text-[11px] text-muted-foreground">Instalacje elektryczne</p></div>
      </Link>
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
        <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300 md:inline-flex"><ShieldCheck className="size-3.5" /> Właściciel</span>
        {refresh && <Notifications refresh={refresh}/>}
        <Button asChild variant="ghost" className="size-11 rounded-xl sm:w-auto sm:px-3" aria-label="Strona główna"><Link href="/"><Home /><span className="hidden sm:inline">Strona</span></Link></Button>
        <Button variant="outline" className="size-11 rounded-xl sm:w-auto sm:px-4" onClick={onLogout} aria-label="Wyloguj"><LogOut /><span className="hidden sm:inline">Wyloguj</span></Button>
      </div>
    </div>
  </header>;
}

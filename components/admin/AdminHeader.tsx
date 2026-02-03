"use client";
import Link from "next/link";
import { Unlock, ArrowLeft, LogOut, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "../brand/molecules/Brand";

interface AdminHeaderProps {
  onLogout: () => void;
}

export function AdminHeader({ onLogout }: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        {/* Lewa strona: Brand i Tytuł */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="shrink-0 scale-90 sm:scale-100 origin-left">
            <Brand />
          </div>
          <div className="hidden xs:block h-8 w-[1px] bg-white/10 mx-1" />
          <h1 className="text-sm sm:text-lg font-bold text-foreground flex items-center gap-2 truncate">
            <Unlock className="w-4 h-4 text-primary shrink-0" />
            <span className="hidden sm:inline">Panel Administracyjny</span>
            <span className="sm:hidden">Admin</span>
          </h1>
        </div>

        {/* Prawa strona: Akcje */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <Link href="/">
            <Button
              variant="ghost"
              size="sm"
              className="h-9 px-2 sm:px-3 text-white/70 hover:text-white"
            >
              <Home className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline text-xs">Strona główna</span>
            </Button>
          </Link>

          <Button
            variant="outline"
            size="sm"
            onClick={onLogout}
            className="h-9 px-2 sm:px-4 border-white/10 bg-white/5 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20 transition-colors"
          >
            <LogOut className="w-4 h-4 sm:mr-2" />
            <span className="hidden sm:inline text-xs">Wyloguj</span>
          </Button>
        </div>
      </div>
    </header>
  );
}

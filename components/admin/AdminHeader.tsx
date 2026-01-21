"use client";
import Image from "next/image";
import Link from "next/link";
import { Unlock, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AdminHeaderProps {
  onLogout: () => void;
}

export function AdminHeader({ onLogout }: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Image src="/images/logo.png" alt="MPE" width={40} height={40} />
          <div>
            <h1 className="text-lg font-bold text-foreground flex items-center gap-2">
              <Unlock className="w-5 h-5 text-primary" />
              Panel Administracyjny
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/">
            <Button variant="ghost" size="sm" className="cursor-pointer">
              <ArrowLeft className="w-4 h-4 mr-2" /> Strona główna
            </Button>
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={onLogout}
            className="cursor-pointer"
          >
            Wyloguj
          </Button>
        </div>
      </div>
    </header>
  );
}

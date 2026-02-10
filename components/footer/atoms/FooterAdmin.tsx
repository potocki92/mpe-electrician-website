"use client"
import { Lock } from "lucide-react";
import Link from "next/link";

export const FooterAdmin = () => {
  return (
    <Link
      href="/admin"
      rel="nofollow"
      className="group text-[10px] uppercase tracking-widest text-muted-foreground/40 hover:text-primary flex items-center gap-1.5 transition-colors"
    >
      <Lock className="w-3 h-3 group-hover:animate-pulse" />
      Strefa Autoryzowana
    </Link>
  );
};

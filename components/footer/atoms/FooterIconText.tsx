"use client"
import { LucideIcon } from "lucide-react";

interface FooterIconTextProps {
  icon: LucideIcon;
  children: React.ReactNode;
}

export function FooterIconText({ icon: Icon, children }: FooterIconTextProps) {
  return (
    <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
      <Icon className="w-4 h-4 shrink-0 text-primary/70" />
      <span>{children}</span>
    </div>
  );
}

"use client"
import { LucideIcon } from "lucide-react";
import Link from "next/link";

interface FooterContactItemProps {
  href: string;
  icon: LucideIcon;
  children: React.ReactNode;
}

export function FooterContactItem({
  href,
  icon: Icon,
  children,
}: FooterContactItemProps) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition"
    >
      <Icon className="w-4 h-4 shrink-0" />
      {children}
    </Link>
  );
}

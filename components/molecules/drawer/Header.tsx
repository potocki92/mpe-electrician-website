"use client"

import { DrawerDescription } from "@/components/atoms/drawer/Description";
import { DrawerTitle } from "@/components/atoms/drawer/Title";
import { cn } from "@/lib/utils";


interface DrawerHeaderProps {
  title: string;
  description?: string;
  className?: string;
}

export const DrawerHeader = ({ title, description, className }: DrawerHeaderProps) => (
  <div className={cn("px-6 pb-4 mb-4 space-y-1 border-b border-border", className)}>
    <DrawerTitle>{title}</DrawerTitle>
    {description && <DrawerDescription>{description}</DrawerDescription>}
  </div>
);
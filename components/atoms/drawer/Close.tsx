"use client";

import clsx from "clsx";
import { X } from "lucide-react";
import { Drawer } from "vaul";

export const DrawerClose = ({ className }: { className?: string }) => {
  return (
    <Drawer.Close 
      className={clsx(
        "bg-secondary/50 text-muted-foreground",
        "transition-all hover:bg-secondary hover:text-foreground",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "active:scale-95 z-50",
        className
      )}
      aria-label="Zamknij"
    >
      <X className="h-4 w-4" />
    </Drawer.Close>
  );
};
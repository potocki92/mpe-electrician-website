"use client"

import clsx from "clsx";1
import { Drawer } from "vaul";


export const DrawerOverlay = ({ className }: { className?: string }) => (
  <Drawer.Overlay
    className={clsx(
      "fixed inset-0 z-50 bg-black/40 backdrop-blur-md",
      className,
    )}
  />
);

"use client";

import clsx from "clsx";
import React from "react";
import * as Drawer from "vaul";

import { DrawerOverlay } from "@/components/atoms/drawer/Overlay";

export const DrawerContent = ({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Drawer.Content>) => (
  <Drawer.Portal>
    <DrawerOverlay />
    <Drawer.Content
      className={clsx(
        "fixed inset-x-0 top-0 left-0 right-0 z-50 flex flex-col outline-none",
        "bg-card text-foreground rounded-t-[20px] h-dvh",
        className,
      )}
      {...props}
    >
      {children}
    </Drawer.Content>
  </Drawer.Portal>
);

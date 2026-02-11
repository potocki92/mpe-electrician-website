"use client";

import clsx from "clsx";
import React from "react";
import { Drawer as Vaul } from "vaul";

import { DrawerHandle } from "@/components/atoms/drawer";
import { DrawerOverlay } from "@/components/atoms/drawer/Overlay";

export const DrawerContent = ({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Vaul.Content>) => (
  <Vaul.Portal>
    <DrawerOverlay />
    <Vaul.Content
      className={clsx(
        "z-50 flex flex-col fixed bottom-0 left-0 right-0 max-h-svh rounded-t-[30px] outline-none",
        "bg-card text-foreground rounded-t-[20px]",
        "transition-all duration-300 ease-in-out",
        className,
      )}
      {...props}
    >
      <DrawerHandle />
      <div className="max-w-md w-full mx-auto overflow-auto p-4 rounded-t-[10px]">
        {children}
      </div>
    </Vaul.Content>
  </Vaul.Portal>
);

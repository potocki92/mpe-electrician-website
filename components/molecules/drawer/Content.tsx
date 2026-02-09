// atoms/drawer/DrawerContent.tsx
import * as Drawer from "vaul";
import clsx from "clsx";
import React from "react";

export const DrawerContent = ({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Drawer.Content>) => (
  <Drawer.Portal>
    <Drawer.Overlay />
    <Drawer.Content
      className={clsx(
        "fixed inset-0 z-50",
        "bg-card text-card-foreground",
        "flex flex-col",
        "focus:outline-none",
        className,
      )}
      {...props}
    >
      {children}
    </Drawer.Content>
  </Drawer.Portal>
);

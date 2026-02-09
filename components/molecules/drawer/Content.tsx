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
        "fixed bottom-0 left-0 right-0 z-50 flex flex-col focus:outline-none",
        "bg-card text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </Drawer.Content>
  </Drawer.Portal>
);

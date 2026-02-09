// DrawerTitle.tsx
import { Drawer } from "vaul";
import React from "react";
import clsx from "clsx";

type DrawerTitleProps = React.ComponentProps<typeof Drawer.Title>;

const DrawerTitle = ({ className, ...props }: DrawerTitleProps) => {
  return (
    <Drawer.Title aria-labelledby={""}
      className={clsx("text-2xl font-bold text-foreground", className)}
      {...props}
    />
  );
};

export { DrawerTitle };

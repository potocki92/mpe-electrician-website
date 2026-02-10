"use client"

import clsx from "clsx";
import React from "react";
import { Drawer } from "vaul";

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

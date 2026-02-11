"use client";

import clsx from "clsx";
import React from "react";
import { Drawer as Vaul } from "vaul";

type DrawerTitleProps = React.ComponentProps<typeof Vaul.Title>;

const DrawerTitle = ({ className, ...props }: DrawerTitleProps) => {
  return (
    <Vaul.Title
      className={clsx("text-2xl font-bold text-foreground", className)}
      {...props}
    />
  );
};

export { DrawerTitle };

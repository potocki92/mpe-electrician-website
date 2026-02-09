// DrawerDescription.tsx
import { Drawer } from "vaul";
import React from "react";
import clsx from "clsx";

type DrawerDescriptionProps = React.ComponentProps<typeof Drawer.Description>;

const DrawerDescription = ({ className, ...props }: DrawerDescriptionProps) => {
  return (
    <Drawer.Description
      className={clsx(
        "text-muted-foreground mt-1 leading-relaxed",
        className,
      )}
      {...props}
    />
  );
};

export { DrawerDescription };

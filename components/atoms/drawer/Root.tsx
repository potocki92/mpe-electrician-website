"use client"

import React, { useState } from "react";
import { Drawer } from "vaul";

type Props = React.ComponentProps<typeof Drawer.Root>;

const snapPoints = [0.4, 0.8, 0.94];

export const DrawerRoot = ({ children, ...props }: Props) => {
  const [snap, setSnap] = useState<number | string | null>(snapPoints[1]);
  return (
    <Drawer.Root
      snapPoints={snapPoints}
      activeSnapPoint={snap}
      setActiveSnapPoint={setSnap}
      fadeFromIndex={0}
      {...props}
    >
      {children}
    </Drawer.Root>
  );
};

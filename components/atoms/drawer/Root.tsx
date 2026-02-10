"use client";

import React, { useState } from "react";
import { Drawer } from "vaul";

type Props = React.ComponentProps<typeof Drawer.Root>;
const snapPoints = ["300px", 1];

export const DrawerRoot = ({ children, ...props }: Props) => {
  const [snap, setSnap] = useState<number | string | null>(snapPoints[0]);
  return (
    <Drawer.Root
      snapPoints={snapPoints}
      activeSnapPoint={snap}
      setActiveSnapPoint={setSnap}
      fadeFromIndex={1}
      shouldScaleBackground
      {...props}
    >
      {children}
    </Drawer.Root>
  );
};

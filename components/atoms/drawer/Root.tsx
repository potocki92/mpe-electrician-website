"use client";

import React, { useState } from "react";
import { Drawer } from "vaul";

type Props = React.ComponentProps<typeof Drawer.Root>;
const snapPoints = [0.75,  1];

export const DrawerRoot = ({ children, shouldScaleBackground = true, ...props }: Props) => {
  const [snap, setSnap] = useState<number | string | null>(snapPoints[0]);
  return (
    <Drawer.Root
      snapPoints={snapPoints}
      activeSnapPoint={snap}
      setActiveSnapPoint={setSnap}
      fadeFromIndex={1}
      shouldScaleBackground={shouldScaleBackground}
      {...props}
    >
      {children}
    </Drawer.Root>
  );
};

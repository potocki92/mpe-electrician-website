"use client";

import { ComponentProps, useState } from "react";
import { Drawer as Vaul } from "vaul";

type Props = ComponentProps<typeof Vaul.Root>;
const snapPoints = [0.75, 1];

export const DrawerRoot = ({
  children,
  shouldScaleBackground = true,
  ...props
}: Props) => {
  const [snap, setSnap] = useState<number | string | null>(snapPoints[1]);
  return (
    <Vaul.Root
      {...props}
      snapPoints={snapPoints}
      activeSnapPoint={snap}
      setActiveSnapPoint={setSnap}
      shouldScaleBackground={shouldScaleBackground}
      snapToSequentialPoint
      repositionInputs={false}
    >
      {children}
    </Vaul.Root>
  );
};


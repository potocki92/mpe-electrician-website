// atoms/drawer/DrawerRoot.tsx
import { Drawer } from "vaul";
import React, { useState } from "react";

type Props = React.ComponentProps<typeof Drawer.Root>;

const snapPoints = ["300px", "355px", 1];

export const DrawerRoot = ({ children, ...props }: Props) => {
  const [snap, setSnap] = useState<number | string | null>(snapPoints[0]);
  return (
    <Drawer.Root snapPoints={snapPoints} activeSnapPoint={snap} setActiveSnapPoint={setSnap} {...props}>
      {children}
    </Drawer.Root>
  );
};

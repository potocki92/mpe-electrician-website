// atoms/drawer/DrawerOverlay.tsx
import { Drawer } from "vaul";
import clsx from "clsx";


export const DrawerOverlay = ({ className }: { className?: string }) => (
  <Drawer.Overlay
    className={clsx(
      "fixed inset-0 z-50 bg-black/60 backdrop-blur-md",
      className,
    )}
  />
);

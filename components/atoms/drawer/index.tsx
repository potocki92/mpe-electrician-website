import { DrawerClose } from "./Close";
import { DrawerDescription } from "./Description";
import { DrawerHandle } from "./Handle";
import { DrawerOverlay } from "./Overlay";
import { DrawerRoot } from "./Root";
import { DrawerTitle } from "./Title";
import { DrawerTrigger } from "./Trigger";

export const Drawer = Object.assign(DrawerRoot, {
  Trigger: DrawerTrigger,
  Handle: DrawerHandle,
  Title: DrawerTitle,
  Description: DrawerDescription,
  Close: DrawerClose,
  Overlay: DrawerOverlay,
});

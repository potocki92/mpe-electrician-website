import { DrawerContent } from "./Content";
import { DrawerRoot } from "./Root";
import { DrawerTrigger } from "./Trigger";

type DrawerComponent = typeof DrawerRoot & {
    Trigger: typeof DrawerTrigger
    Content: typeof DrawerContent
}

const Drawer = DrawerRoot as DrawerComponent;

Drawer.Trigger = DrawerTrigger;
Drawer.Content = DrawerContent;


export { Drawer }
"use client";
import { ReactNode } from "react";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

// import { ContactForm } from "../contact-form/ContactForm";

interface ContactDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
}
export const ContactDrawer = ({
  open,
  onOpenChange,
  children,
}: ContactDrawerProps) => {
  return (
    <Drawer
      shouldScaleBackground
      direction="bottom"
      open={open}
      onOpenChange={onOpenChange}
      fixed
    >
      <DrawerTrigger asChild>{children}</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Kontakt</DrawerTitle>
          <DrawerDescription>Zostaw dane – oddzwonimy</DrawerDescription>
        </DrawerHeader>
        <div className="no-scrollbar overflow-y-auto px-4">
          {/* <ContactForm
            onSuccessClose={() => onOpenChange(false)}
            portalTargetId="drawer-footer-actions"
          /> */}
        </div>
        <DrawerFooter id="drawer-footer-actions" className="pt-2 pb-6 px-4" />
      </DrawerContent>
    </Drawer>
  );
};

"use client";

import { Drawer } from "@/components/atoms/drawer";
import {
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
} from "@/components/molecules/drawer";
import { ContactForm } from "@/components/organisms/contact-form/Contact";

interface ContactDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ContactDrawer = ({ open, onOpenChange }: ContactDrawerProps) => {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <Drawer.Handle />
        <DrawerHeader>
          <Drawer.Title>Kontakt</Drawer.Title>
          <Drawer.Description>Zostaw dane – oddzwonimy</Drawer.Description>
        </DrawerHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4 min-h-0">
          <ContactForm onSuccessClose={() => onOpenChange(false)} />
        </div>
        <DrawerFooter>
           <Drawer.Close /> 
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

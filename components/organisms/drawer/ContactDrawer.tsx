// organisms/drawer/ContactDrawer.tsx
"use client";

import { Drawer } from "vaul";
import { ContactForm } from "@/components/organisms/contact-form/Contact";
import { DrawerContent, DrawerHeader } from "@/components/molecules/drawer";
import { DrawerHandle } from "@/components/atoms/drawer/Handle";
import { DrawerDescription } from "@/components/atoms/drawer/Description";
import { DrawerTitle } from "@/components/atoms/drawer/Title";

interface ContactDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ContactDrawer = ({ open, onOpenChange }: ContactDrawerProps) => {
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="max-h-[96vh]">
        <DrawerHandle />
        <DrawerHeader>
          <DrawerTitle>Kontakt</DrawerTitle>
          <DrawerDescription>Zostaw dane – oddzwonimy</DrawerDescription>
        </DrawerHeader>
        
        {/* Kontener formularza */}
        <div className="flex-1 overflow-y-auto px-6 mt-6">
          <ContactForm onSuccessClose={() => onOpenChange(false)} />
        </div>
      </DrawerContent>
    </Drawer.Root>
  );
};
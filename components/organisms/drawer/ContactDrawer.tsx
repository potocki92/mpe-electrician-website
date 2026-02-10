"use client";

import { Drawer } from "vaul";

import { DrawerDescription } from "@/components/atoms/drawer/Description";
import { DrawerHandle } from "@/components/atoms/drawer/Handle";
import { DrawerTitle } from "@/components/atoms/drawer/Title";
import { DrawerContent, DrawerHeader } from "@/components/molecules/drawer";
import { ContactForm } from "@/components/organisms/contact-form/Contact";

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
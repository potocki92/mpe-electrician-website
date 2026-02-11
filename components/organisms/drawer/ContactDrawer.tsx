"use client";

import { Drawer } from "@/components/atoms/drawer";
import { DrawerContent, DrawerHeader } from "@/components/molecules/drawer";
import { ContactForm } from "@/components/organisms/contact-form/Contact";

interface ContactDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}
export const ContactDrawer = ({ open, onOpenChange }: ContactDrawerProps) => {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader title="Kontakt" description="Zostaw dane – oddzwonimy" />
        <ContactForm onSuccessClose={() => onOpenChange(false)} />
      </DrawerContent>
    </Drawer>
  );
};

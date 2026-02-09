// organisms/drawer/ContactDrawer.tsx
"use client";

import { Drawer } from "@/components/atoms/drawer";
import { DrawerHeader, DrawerContent } from "@/components/molecules/drawer";
import { ContactForm } from "@/components/organisms/contact-form/Contact";

interface ContactDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ContactDrawer = ({
  open,
  onOpenChange,
}: ContactDrawerProps) => (
  <Drawer open={open} onOpenChange={onOpenChange}>
    <DrawerContent>
      <Drawer.Handle />
      <DrawerHeader>
        <Drawer.Title>Kontakt</Drawer.Title>
        <Drawer.Description>
          Zostaw dane – oddzwonimy
        </Drawer.Description>
      </DrawerHeader>
      <div className="px-6 py-6 overflow-auto">
        <ContactForm />
      </div>
    </DrawerContent>
  </Drawer>
);

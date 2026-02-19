"use client";

import { Phone } from "lucide-react";

import { UniversalButton } from "@/components/UniversalButton";

const PHONE_NUMBER = process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER || "";

export const NavbarContactButton = () => {
  return (
    <a href={`tel:${PHONE_NUMBER}`}>
      <UniversalButton
        icon={<Phone className="w-4 h-4" />}
        variant="primary"
      >
        Zadzwoń teraz
      </UniversalButton>
    </a>
  );
};

"use client";

import { Phone } from "lucide-react";

export const NavbarContactButton = () => (
  <a
    href={`tel:${process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER || ""}`}
    className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold tracking-wide text-black active:brightness-90"
  >
    <Phone className="size-4 fill-current" aria-hidden="true" />
    Zadzwoń teraz
  </a>
);

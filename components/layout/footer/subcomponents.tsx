import Link from "next/link";
import { ReactNode } from "react";

import { FooterSectionProps } from "./footer.types";

export const FooterSection = ({ title, children }: FooterSectionProps) => (
  <section>
    <h3 className="mb-4 text-sm font-semibold tracking-wide uppercase">
      {title}
    </h3>
    {children}
  </section>
);

export const FooterListItem = ({ children }: { children: ReactNode }) => (
  <li className="text-sm text-muted-foreground border-l-2 border-transparent hover:border-primary/40 hover:pl-2 transition-all">
    {children}
  </li>
);

export const FooterAdminLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link
    href={href}
    rel="nofollow"
    className="text-[10px] uppercase tracking-widest text-muted-foreground/40 hover:text-primary transition-colors"
  >
    {children}
  </Link>
);

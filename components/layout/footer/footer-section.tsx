import { FooterSectionProps, FooterContactItemProps } from "../footer.types";

export const FooterSection = ({ title, children }: FooterSectionProps) => (
  <section>
    <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide">{title}</h3>
    {children}
  </section>
);

export const ContactItem = ({ href, icon: Icon, children }: FooterContactItemProps) => (
  <a href={href} className="flex items-center gap-2 text-sm hover:text-primary transition">
    <Icon className="h-4 w-4" />
    {children}
  </a>
);

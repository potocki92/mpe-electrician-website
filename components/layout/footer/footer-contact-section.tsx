import { Phone, Mail, MapPin } from "lucide-react";

import { FOOTER_LINKS } from "./footer.constants";
import { FooterSection } from "./subcomponents";

export const FooterContactSection = () => {
  const { tel, email, location } = FOOTER_LINKS.contact;

  return (
    <FooterSection title="Kontakt">
      <div className="space-y-4">
        <a href={`tel:${tel}`} className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition">
          <Phone className="w-4 h-4 shrink-0" />
          {tel}
        </a>
        <a href={`mailto:${email}`} className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition">
          <Mail className="w-4 h-4 shrink-0" />
          {email}
        </a>
        <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4 shrink-0" />
          {location}
        </div>
      </div>
    </FooterSection>
  );
};

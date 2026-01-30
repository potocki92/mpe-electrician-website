import { Phone, Mail, MapPin } from "lucide-react";
import { FooterSection } from "../molecules/FooterSection";
import { FooterContactItem } from "../molecules/FooterContactItem";
import { FooterIconText } from "../atoms/FooterIconText";
import { FOOTER_LINKS } from "@/constants/footer";

export function FooterContactSection() {
  const { tel, email, location } = FOOTER_LINKS.contact;

  return (
    <FooterSection title="Kontakt">
      <div className="space-y-4">
        <FooterContactItem href={`tel:${tel}`} icon={Phone}>
          {tel}
        </FooterContactItem>

        <FooterContactItem href={`mailto:${email}`} icon={Mail}>
          {email}
        </FooterContactItem>

        <FooterIconText icon={MapPin}>{location}</FooterIconText>
      </div>
    </FooterSection>
  );
}

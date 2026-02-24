import { CONTACT_ITEMS } from "./footer.constants";
import { ContactItem } from "./subcomponents/footer-contact-item";
import { FooterSection } from "./subcomponents/footer-section";

/**
 * Komponent `FooterContactSection`.
 *
 * Sekcja kontaktowa stopki, która renderuje elementy z tablicy `CONTACT_ITEMS`
 * (np. telefon, e-mail, adres) wraz z odpowiednimi ikonami.
 *
 * Funkcje:
 * - pomija rekordy bez wartości (`value`),
 * - renderuje link `<a>` dla pozycji z `href`,
 * - dla pozostałych pozycji renderuje nieklikalny kontener,
 * - utrzymuje jednolite formatowanie przez `ContactItem`.
 *
 * @returns Element JSX reprezentujący sekcję kontaktową stopki.
 */
export const FooterContactSection = () => {
  return (
    <FooterSection title="Kontakt">
      <address className="space-y-2 not-italic">
        {CONTACT_ITEMS.map((item, index) => {
          if (!item.value) return null;
          return (
            <ContactItem key={index} href={item.href} icon={item.icon}>
              {item.value}
            </ContactItem>
          );
        })}
      </address>
    </FooterSection>
  );
};

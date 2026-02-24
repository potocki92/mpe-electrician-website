import { FooterSectionProps } from "../footer.types";

/**
 * Komponent `FooterSection`.
 *
 * Uniwersalny kontener sekcji stopki, który wyświetla tytuł
 * oraz dowolną zawartość przekazaną jako `children`.
 *
 * @returns Element JSX reprezentujący sekcję stopki.
 */
export const FooterSection = ({ title, children }: FooterSectionProps) => (
  <section>
    <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide">
      {title}
    </h3>
    {children}
  </section>
);

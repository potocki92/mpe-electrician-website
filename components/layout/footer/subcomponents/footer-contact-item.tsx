import { getFormattedHref } from "@/lib/utils/formatters";

import { FooterContactItemProps } from "../footer.types";

/**
 * Komponent `ContactItem`.
 *
 * Renderuje pojedynczy element kontaktowy stopki z ikoną oraz treścią.
 * Jeśli przekazano `href`, komponent generuje element klikalny `<a>`.
 *
 * @returns Element JSX reprezentujący pojedynczy element kontaktowy.
 */
export const ContactItem = ({
  href,
  icon: Icon,
  children,
}: FooterContactItemProps) => {
  const formattedHref = href ? getFormattedHref(href) : undefined;

  const containerStyles =
    "flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition group";

  const content = (
    <>
      <Icon className="h-4 w-4 shrink-0 text-muted-foreground/60 group-hover:text-primary transition-colors" />
      {children}
    </>
  );

  if (formattedHref) {
    return (
      <a
        href={formattedHref}
        className={containerStyles}
        aria-label={`Kontakt: ${children}`}
      >
        {content}
      </a>
    );
  }

  return <div className={containerStyles}>{content}</div>;
};

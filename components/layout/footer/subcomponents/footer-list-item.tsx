import { FooterListItemProps } from "../footer.types";

/**
 * Komponent `FooterListItem`.
 *
 * Reużywalny element listy używany w sekcjach stopki.
 * Zapewnia spójne formatowanie tekstu i efekt hover.
 *
 * @returns Element JSX reprezentujący stylowany element listy w stopce.
 */
export const FooterListItem = ({ children }: FooterListItemProps) => (
  <li className="text-sm text-muted-foreground border-l-2 border-transparent hover:border-primary/40 hover:pl-2 transition-all">
    {children}
  </li>
);

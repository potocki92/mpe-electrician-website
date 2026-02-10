"use client"
export const FooterCopy = () => {
  const currentYear = new Date().getFullYear();
  return (
    <p className="text-xs text-muted-foreground text-center sm:text-left">
      &copy; {currentYear} <strong>MPE Instalacje Elektryczne</strong>. Wszelkie
      prawa zastrzeżone.
    </p>
  );
};

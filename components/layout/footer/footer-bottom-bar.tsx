import Link from "next/link";

export const FooterBottomBar = () => (
  <div className="border-t border-border mt-12 pt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
    <p className="text-xs text-muted-foreground text-center sm:text-left">
      &copy; {new Date().getFullYear()} <strong>MPE Electrician</strong>. All rights reserved.
    </p>
    <Link href="/polityka-prywatnosci#ustawienia-analityki" className="text-xs text-muted-foreground hover:text-primary underline underline-offset-4">Ustawienia analityki</Link>
  </div>
);


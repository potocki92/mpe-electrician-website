"use client"
interface FooterListItemProps {
  children: React.ReactNode;
}

export function FooterListItem({ children }: FooterListItemProps) {
  return (
    <li className="text-sm text-muted-foreground border-l-2 border-transparent hover:border-primary/40 hover:pl-2 transition-all">
      {children}
    </li>
  );
}

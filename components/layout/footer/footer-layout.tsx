import { ReactNode } from "react";

interface FooterLayoutProps {
  brand: ReactNode;
  content: ReactNode;
  bottomBar: ReactNode;
}

export const FooterLayout = ({
  brand,
  content,
  bottomBar,
}: FooterLayoutProps) => (
  <footer className="bg-background border-t border-border">
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {brand}
        {content}
      </div>
      {bottomBar}
    </div>
  </footer>
);

import { ReactNode } from "react";

interface FooterLayoutProps {
  brand: ReactNode;
  content: ReactNode;
  bottomBar: ReactNode;
}

export const FooterLayout = ({ brand, content, bottomBar }: FooterLayoutProps) => (
  <footer className="bg-background border-t border-border">
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          {brand}
        </div>
        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {content}
        </div>
      </div>
      {bottomBar}
    </div>
  </footer>
);

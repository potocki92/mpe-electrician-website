"use client"
interface FooterLayoutProps {
  brand: React.ReactNode;
  contact: React.ReactNode;
  services: React.ReactNode;
  bottomBar: React.ReactNode;
}

export function FooterLayout({
  brand,
  contact,
  services,
  bottomBar,
}: FooterLayoutProps) {
  return (
    <footer className="bg-background border-t border-border">
      <h2 className="sr-only">Stopka</h2>

      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {brand}

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {contact}
            {services}
          </div>
        </div>

        {bottomBar}
      </div>
    </footer>
  );
}

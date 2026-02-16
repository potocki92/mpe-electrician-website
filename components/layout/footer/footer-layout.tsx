import { FooterLayoutProps } from "./footer.types";

/**
 * FooterLayout Component
 *
 * Main layout component for the website footer.
 * Composes the brand section, content sections, and bottom bar.
 *
 * Features:
 * - Responsive grid layout: single column on small screens, three columns on medium and larger screens.
 * - Maximum width container with padding for consistent spacing.
 * - Accepts pre-built footer sections as props (`brand`, `content`, `bottomBar`) for modularity.
 *
 * Example usage:
 * ```tsx
 * <FooterLayout
 *   brand={<FooterBrandInfo />}
 *   content={
 *     <>
 *       <FooterContactSection />
 *       <FooterServicesSection />
 *     </>
 *   }
 *   bottomBar={<FooterBottomBar />}
 * />
 * ```
 *
 * @returns JSX element representing the full footer layout
 */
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

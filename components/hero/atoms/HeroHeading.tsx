"use client"
export const HeroHeading = ({ children }: { children: React.ReactNode }) => (
  <h1 className="text-[2rem] leading-[1.1] xs:text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 drop-shadow-md">
    {children}
  </h1>
);

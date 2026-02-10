"use client"
export const HeroDescription = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <p className="text-sm md:text-lg text-zinc-300 font-normal leading-relaxed max-w-lg">
    {children}
  </p>
);

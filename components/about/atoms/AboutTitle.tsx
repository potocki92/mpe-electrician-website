"use client"
export const AboutTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-xl font-bold text-white tracking-tight leading-tight group-hover:text-yellow-500 transition-colors">
    {children}
  </h3>
);

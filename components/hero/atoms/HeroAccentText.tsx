"use client";
export const HeroAccentText = ({ children }: { children: React.ReactNode }) => (
  <div className="border-l-4 border-yellow-500 pl-4 md:pl-6 ml-1">
    <p className="text-xs md:text-xl text-white/90 font-medium leading-relaxed">
      {children}
    </p>
  </div>
);

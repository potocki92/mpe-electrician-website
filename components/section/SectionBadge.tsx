"use client";
export const SectionBadge = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="inline-block px-4 py-1.5 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-sm text-yellow-500 font-medium mb-4">
      {children}
    </div>
  );
};

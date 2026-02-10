"use client";
type DescriptionProps = {
  children: React.ReactNode;
};

export const Description = ({ children }: DescriptionProps) => {
  return (
    <p className="text-xs md:text-sm text-zinc-400 font-normal leading-relaxed max-w-prose">
      {children}
    </p>
  );
};

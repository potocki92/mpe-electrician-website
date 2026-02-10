"use client";
type TitleProps = {
  children: React.ReactNode;
};

export const Title = ({ children }: TitleProps) => {
  return <h3 className="text-xl font-semibold text-white">{children}</h3>;
};

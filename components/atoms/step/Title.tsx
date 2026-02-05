type TitleProps = {
  children: React.ReactNode;
};

export const Title = ({ children }: TitleProps) => {
  return <h3 className="text-xl font-semibold mb-6 text-white">{children}</h3>;
};

type StepTitleProps = {
  children: React.ReactNode;
};

export const StepTitle = ({ children }: StepTitleProps) => {
  return <h3 className="text-xl font-semibold mb-6 text-white">{children}</h3>;
};

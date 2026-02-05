export const FieldWrapper = ({
  children,
  className = "mt-6",
}: {
  children: React.ReactNode;
  className?: string;
}) => <div className={className}>{children}</div>;

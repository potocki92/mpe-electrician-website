interface DataListValueProps {
  children: React.ReactNode;
}

export const DataListValue = ({ children }: DataListValueProps) => {
  return <div className="text-sm">{children}</div>;
}

interface DataListLabelProps {
  children: React.ReactNode;
}

export const DataListLabel = ({ children }: DataListLabelProps) => {
  return (
    <div className="text-xs uppercase font-semibold text-muted-foreground">
      {children}
    </div>
  );
}

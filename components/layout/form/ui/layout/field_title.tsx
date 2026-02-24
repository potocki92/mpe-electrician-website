/** ui/layout/field_title.tsx - module in form layout architecture. */
"use client";
type FieldTitleProps = {
  children: React.ReactNode;
};

export const FieldTitle = ({ children }: FieldTitleProps) => {
  return <h3 className="text-xl font-semibold text-white">{children}</h3>;
};

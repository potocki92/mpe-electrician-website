/** views/form_body.tsx - module in form layout architecture. */
"use client";
type BodyProps = {
  children: React.ReactNode;
};

export const FormBody = ({ children }: BodyProps) => {
  return <div className="flex flex-col gap-5">{children}</div>;
};

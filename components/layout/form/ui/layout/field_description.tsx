/** ui/layout/field_description.tsx - module in form layout architecture. */
"use client";
type FieldDescriptionProps = {
  children: React.ReactNode;
};

export const FieldDescription = ({ children }: FieldDescriptionProps) => {
  return (
    <p className="text-xs md:text-sm text-zinc-400 font-normal leading-relaxed max-w-prose">
      {children}
    </p>
  );
};

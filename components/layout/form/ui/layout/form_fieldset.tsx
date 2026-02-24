/** ui/layout/form_fieldset.tsx - module in form layout architecture. */
"use client";
type Props = {
  legend?: string;
  children: React.ReactNode;
};

export const FormFieldset = ({ legend, children }: Props) => {
  return (
    <fieldset className="flex flex-col gap-10 border-0 p-0 m-0">
      <legend className="sr-only">
        {legend}
      </legend>

      {children}
    </fieldset>
  );
}

type Props = {
  legend: string;
  children: React.ReactNode;
};
// animate-in fade-in slide-in-from-right-4 duration-300
export const Fieldset = ({ legend, children }: Props) => {
  return (
    <fieldset className="flex flex-col gap-10 border-0 p-0 m-0">
      <legend className="sr-only">
        {legend}
      </legend>

      {children}
    </fieldset>
  );
}

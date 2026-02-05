type LabelProp = {
  children: React.ReactNode;
};
export const Label = ({ children }: LabelProp) => {
  return (
    <label className="text-sm font-semibold text-white/70 block mb-2">
      {children}
    </label>
  );
};

type InputLabelProp = {
  children: React.ReactNode;
};
export const InputLabel = ({ children }: InputLabelProp) => {
  return (
    <label className="text-sm font-semibold text-white/70 block mb-2">
      {children}
    </label>
  );
};

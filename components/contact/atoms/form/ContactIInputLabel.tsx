type ContactInputLabelProp = {
  children: React.ReactNode;
};
export const ContactInputLabel = ({ children }: ContactInputLabelProp) => {
  return (
    <label className="text-sm font-semibold text-white/70 block mb-2">
      {children}
    </label>
  );
};

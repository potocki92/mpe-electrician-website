type ContactSectionTitleProps = {
  children: React.ReactNode;
};

export const ContactSectionTitle = ({ children }: ContactSectionTitleProps) => {
  return <h3 className="text-xl font-semibold mb-6 text-white">{children}</h3>;
};

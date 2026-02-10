"use client"
export const ContactCalendarLabel = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <label className="text-sm font-semibold text-white/70 block mb-2">
      {children}
    </label>
  );
};

// molecules/drawer/DrawerFooter.tsx
export const DrawerFooter = ({ children }: { children: React.ReactNode }) => (
  <div className="px-6 pt-4 border-t border-border flex justify-end gap-3">
    {children}
  </div>
);

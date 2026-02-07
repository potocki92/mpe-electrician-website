interface DrawerContentContainerProps {
  children: React.ReactNode;
}

export const DrawerContainer = ({
  children,
}: DrawerContentContainerProps) => {
  return (
    <div
      className="
        fixed bottom-0 left-0 right-0 z-50
        min-h-[80dvh]
        rounded-t-2xl
        overflow-y-auto
        bg-white
        p-4
      "
    >
      {children}
    </div>
  );
};
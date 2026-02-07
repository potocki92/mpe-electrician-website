export const StepContent = ({ children }: { children: React.ReactNode }) => (
  <div className="flex flex-col overflow-hidden transition-all duration-500 ease-in-out">
     {/* Wrapujemy zawartość w animację kroku */}
     {children}
  </div>
);

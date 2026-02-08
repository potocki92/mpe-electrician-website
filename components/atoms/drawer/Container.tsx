import React from 'react';

// Interfejs rozszerza standardowe atrybuty DIV-a, co daje pełną kontrolę (np. nad className)
interface DrawerContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const DrawerContainer = React.forwardRef<HTMLDivElement, DrawerContainerProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`
          relative flex flex-col w-full
          mx-auto max-w-3xl
          rounded-t-[28px]
          border-t border-border/50
          bg-background
          text-foreground
          shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]
          dark:shadow-[0_-10px_40px_-15px_rgba(255,255,255,0.05)]
          min-h-[80dvh]
          p-4 pb-8 sm:p-6
          overflow-hidden
          ${className || ''}
        `}
        {...props}
      >
        {/* Opcjonalnie: Wrapper na treść, aby oddzielić uchwyt (handle) od reszty,
           jeśli DrawerHandle jest pierwszym dzieckiem.
        */}
        <div className="flex flex-col h-full">
            {children}
        </div>
      </div>
    );
  }
);

DrawerContainer.displayName = 'DrawerContainer';

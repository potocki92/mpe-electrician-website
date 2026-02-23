"use client";

export const ErrorPageSkeleton = () => {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6"
      aria-busy="true"
      aria-live="polite"
      aria-label="Ładowanie widoku błędu"
    >
      <div className="w-full max-w-xl rounded-xl border border-border bg-card p-10 space-y-6 motion-safe:animate-pulse">
        <div className="mx-auto h-16 w-16 rounded-full bg-muted" />
        <div className="space-y-3 text-center">
          <div className="h-6 w-40 bg-muted rounded mx-auto" />
          <div className="h-4 w-56 bg-muted rounded mx-auto" />
          <div className="h-3 w-72 bg-muted rounded mx-auto" />
        </div>
        <div className="flex gap-3 justify-center pt-4">
          <div className="h-9 w-32 bg-muted rounded-lg" />
          <div className="h-9 w-28 bg-muted rounded-lg" />
        </div>
      </div>
    </div>
  );
};

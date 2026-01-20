"use client";

import { useState } from "react";
import { Calendar, X } from "lucide-react";

export function AvailabilityBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-primary/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <div className="flex items-center justify-center gap-2 text-sm">
          <Calendar className="w-4 h-4 text-primary-foreground" />
          <span className="text-primary-foreground/90">
            Aktualna dostępność:
          </span>
          <span className="font-semibold text-primary-foreground">
            Wolne terminy od przyszłego tygodnia
          </span>
          <button
            onClick={() => setIsVisible(false)}
            className="absolute right-4 p-1 hover:bg-primary-foreground/10 rounded transition-colors"
            aria-label="Zamknij"
          >
            <X className="w-4 h-4 text-primary-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}

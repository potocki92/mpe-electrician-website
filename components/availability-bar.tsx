import { Calendar } from "lucide-react";

export function AvailabilityBar() {
  return (
    <div className="bg-primary/10 border-b border-primary/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-center gap-2 text-sm">
          <Calendar className="w-4 h-4 text-primary" />
          <span className="text-muted-foreground">
            Dostępne terminy na ten tydzień:
          </span>
          <span className="font-medium text-primary">Środa, Sobota</span>
        </div>
      </div>
    </div>
  );
}

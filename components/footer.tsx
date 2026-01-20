import { Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-8 bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" strokeWidth={1.5} />
            <span className="font-semibold text-foreground">
              Solidne Usługi Elektryczne
            </span>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Wszelkie prawa zastrzeżone.
          </p>
        </div>
      </div>
    </footer>
  );
}

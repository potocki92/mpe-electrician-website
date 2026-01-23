"use client";
import { CheckCircle, Sparkles, X } from "lucide-react";
import { useEffect } from "react";
import { Button } from "../ui/button";

export function ThankYouModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-card border border-border rounded-2xl p-8 max-w-md w-full shadow-2xl animate-in fade-in zoom-in-95 duration-300">
        {/* Close button */}
        <button
          onClick={onClose}
          className="cursor-pointer absolute top-4 right-4 p-2 hover:bg-secondary rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </button>

        {/* Content */}
        <div className="text-center">
          {/* Success icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-green-500/20 blur-xl rounded-full" />
              <div className="relative bg-green-500/10 border border-green-500/30 p-4 rounded-full">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-foreground mb-2">
            Dziękuję za zgłoszenie!
          </h3>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Potwierdzenie wysłano na Twój e-mail.
            <br />
            <span className="text-primary font-medium">
              Mateusz z MPE odezwie się do 24h.
            </span>
          </p>

          <Button
            onClick={onClose}
            className="cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90 px-8"
          >
            Zamknij
          </Button>
        </div>

        {/* Decorative sparkles */}
        <Sparkles className="absolute top-6 left-6 w-5 h-5 text-primary/30" />
        <Sparkles className="absolute bottom-6 right-6 w-4 h-4 text-primary/20" />
      </div>
    </div>
  );
}

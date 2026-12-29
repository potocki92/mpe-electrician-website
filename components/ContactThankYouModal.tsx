"use client";
import { CheckCircle, Sparkles, X } from "lucide-react";
import { useEffect } from "react";
import { createPortal } from "react-dom";

import { Button } from "@/components/ui/button";
import { useHasMounted } from "@/hooks/useHasMounted";

export const ContactThankYouModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const hasMounted = useHasMounted();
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

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!hasMounted || !isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-thankyou-title"
    >
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-[91] bg-card border border-border rounded-2xl p-8 max-w-md w-full shadow-2xl animate-in fade-in zoom-in-95 duration-300">
        <button
          onClick={onClose}
          aria-label="Zamknij okno"
          className="cursor-pointer absolute top-4 right-4 p-2 hover:bg-secondary rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </button>

        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-green-500/20 blur-xl rounded-full" />
              <div className="relative bg-green-500/10 border border-green-500/30 p-4 rounded-full">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
            </div>
          </div>

          <h3
            id="contact-thankyou-title"
            className="text-2xl font-bold text-foreground mb-2"
          >
            Dziękuję za zgłoszenie!
          </h3>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Potwierdzenie wysłano na Twój e-mail.
            <br />
            <span className="text-primary font-medium">
              Mateusz z MPE skontaktuje się w sprawie zlecenia.
            </span>
          </p>

          <Button
            onClick={onClose}
            className="cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90 px-8"
          >
            Zamknij
          </Button>
        </div>

        <Sparkles className="absolute -bottom-2 -right-2 w-12 h-12 text-primary/20 -z-10" />
      </div>
    </div>,
    document.body,
  );
};

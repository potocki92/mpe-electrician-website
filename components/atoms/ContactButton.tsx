"use client";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";

export const ContactButton = ({ isSubmitting }: { isSubmitting: boolean }) => {
  return (
    <Button
      type="submit"
      disabled={isSubmitting}
      className="cursor-pointer w-full bg-yellow-500 text-black hover:bg-yellow-400 font-black uppercase text-xs py-7 rounded-xl shadow-[0_10px_30px_rgba(234,179,8,0.2)] transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
    >
      {isSubmitting ? (
        <span className="flex items-center gap-2">
          <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></span>
          Przetwarzanie...
        </span>
      ) : (
        <>
          <Send className="w-5 h-5 mr-2" /> Poproś o kosztorys w 24h
        </>
      )}
    </Button>
  );
};

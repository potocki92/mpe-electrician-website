"use client";

import { AlertCircle } from "lucide-react";

import { SubmitStatus } from "@/types/types";

interface ContactErrorStatusProps {
  submitStatus: SubmitStatus;
}

/**
 * Error alert shown when sending the contact form fails.
 */
export const ContactErrorStatus = ({
  submitStatus,
}: ContactErrorStatusProps) => {
  if (submitStatus !== "error") {
    return null;
  }

  return (
    <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-500 animate-in fade-in slide-in-from-bottom-2">
      <AlertCircle className="w-5 h-5 shrink-0" />
      <p className="text-sm font-medium">
        Wystąpił błąd podczas wysyłania. Spróbuj ponownie.
      </p>
    </div>
  );
};

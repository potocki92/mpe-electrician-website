"use client";
import { MessageCircle } from "lucide-react";

import { cn } from "@/lib/utils";

export const WhatsAppIcon = ({ className }: { className?: string }) => (
  <MessageCircle className={cn("w-6 h-6", className)} />
);

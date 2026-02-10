"use client"
import { Phone, Mail } from "lucide-react";

interface LeadContactInfoProps {
  phone: string;
  email: string;
}

export function LeadContactInfo({ phone, email }: LeadContactInfoProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div className="text-sm p-2 bg-background rounded-lg flex items-center gap-2 border border-border/50">
        <Phone className="w-4 h-4 text-primary" />
        <span className="text-foreground">{phone}</span>
      </div>
      <div className="text-sm p-2 bg-background rounded-lg flex items-center gap-2 border border-border/50">
        <Mail className="w-4 h-4 text-primary" />
        <span className="text-foreground">{email}</span>
      </div>
    </div>
  );
}

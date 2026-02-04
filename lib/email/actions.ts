import { resend } from "./resend";
import { Lead, Service } from "@/types/types";
import { EMAIL_CONFIG } from "./constants";
import { getAdminEmailHtml } from "./templates/AdminTemplate";
import { getClientEmailHtml } from "./templates/ClientTemplate";

export const sendLeadEmails = async (lead: Lead, serviceNames: string[]) => {
  // Mapowanie danych (jeśli nazwy pól z formularza różnią się od Lead)
  const leadData = {
    ...lead,
    service_type: Array.isArray(lead.service_type)
      ? lead.service_type
      : [lead.service_type],
  };

  return await Promise.all([
    // Email do Admina
    resend.emails.send({
      from: EMAIL_CONFIG.fromAdmin,
      to: EMAIL_CONFIG.adminEmail,
      replyTo: lead.email,
      subject: `⚡ NOWY LEAD: ${lead.name}`,
      html: getAdminEmailHtml(leadData, serviceNames),
    }),

    // Email do Klienta
    resend.emails.send({
      from: EMAIL_CONFIG.fromClient,
      to: lead.email,
      subject: "Potwierdzenie zapytania - MPE Instalacje",
      html: getClientEmailHtml(leadData, serviceNames),
    }),
  ]);
};

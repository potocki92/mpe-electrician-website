import { Lead } from "@/types/types";

export const getAdminEmailHtml = (lead: Lead, serviceNames?: string[]) => {
  // Spójna paleta kolorów
  const theme = {
    bg: "#f1f5f9",
    card: "#ffffff",
    primary: "#0f172a",
    secondary: "#64748b",
    accent: "#fbbf24", // Złoty
    tagBg: "#e2e8f0",
    tagText: "#334155",
    border: "#e2e8f0",
  };

  const dateStr = new Date().toLocaleString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

   const services = serviceNames?.length
    ? serviceNames
    : lead.service_type ?? [];

  const servicesList = services
    .map(
      (s) =>
        `<span style="display:inline-block; background:${theme.tagBg}; color:${theme.tagText}; padding:6px 12px; border-radius:6px; margin:0 4px 4px 0; font-size:12px; font-weight:600;">${s}</span>`,
    )
    .join("");

  const attachmentUrl = lead.file_url ?? null;

  return `
    <!DOCTYPE html>
    <html lang="pl">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Nowy Lead - MPE</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: ${theme.bg}; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
      
      <div style="max-width: 600px; margin: 20px auto; background-color: ${theme.card}; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
        
        <div style="background-color: ${theme.primary}; padding: 15px 25px; border-bottom: 4px solid ${theme.accent};">
           <table width="100%" cellpadding="0" cellspacing="0" border="0">
             <tr>
               <td align="left">
                 <span style="color: #fff; font-weight: bold; font-size: 16px;">NOWE ZGŁOSZENIE</span>
               </td>
               <td align="right">
                 <span style="color: ${theme.accent}; font-size: 13px;">${dateStr}</span>
               </td>
             </tr>
           </table>
        </div>

        <div style="padding: 25px;">
          
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 25px;">
            <tr>
              <td width="50%" valign="top" style="padding-bottom: 15px;">
                <p style="margin:0; font-size:11px; text-transform:uppercase; color:${theme.secondary}; letter-spacing:0.5px; font-weight:bold;">Klient</p>
                <p style="margin:4px 0 0 0; font-size:16px; color:${theme.primary}; font-weight:700;">${lead.name}</p>
              </td>
              <td width="50%" valign="top" style="padding-bottom: 15px;">
                <p style="margin:0; font-size:11px; text-transform:uppercase; color:${theme.secondary}; letter-spacing:0.5px; font-weight:bold;">Telefon</p>
                <a href="tel:${lead.phone}" style="display:block; margin:4px 0 0 0; font-size:16px; color:${theme.primary}; text-decoration:none; font-weight:600;">${lead.phone}</a>
              </td>
            </tr>
            <tr>
              <td colspan="2" valign="top">
                <p style="margin:0; font-size:11px; text-transform:uppercase; color:${theme.secondary}; letter-spacing:0.5px; font-weight:bold;">Email</p>
                <a href="mailto:${lead.email}" style="display:block; margin:4px 0 0 0; font-size:16px; color:#2563eb; text-decoration:none;">${lead.email}</a>
              </td>
            </tr>
          </table>

          <hr style="border: 0; border-top: 1px solid ${theme.border}; margin: 20px 0;">

          <div style="margin-bottom: 25px;">
            <p style="margin:0 0 10px 0; font-size:11px; text-transform:uppercase; color:${theme.secondary}; letter-spacing:0.5px; font-weight:bold;">Wybrane usługi</p>
            <div>${servicesList}</div>
          </div>

          ${
            lead.message
              ? `<div style="background-color: #f8fafc; border: 1px solid ${theme.border}; border-radius: 8px; padding: 15px; margin-bottom: 25px;">
                   <p style="margin:0 0 8px 0; font-size:11px; text-transform:uppercase; color:${theme.secondary}; letter-spacing:0.5px; font-weight:bold;">Treść wiadomości:</p>
                   <p style="margin:0; font-size:14px; line-height:1.6; color:${theme.primary}; font-style:italic;">"${lead.message}"</p>
                 </div>`
              : ""
          }

          ${
            attachmentUrl
              ? `<div style="background-color: #eff6ff; border: 1px dashed #3b82f6; border-radius: 8px; padding: 15px; text-align: center; margin-bottom: 25px;">
                   <p style="margin:0 0 10px 0; font-size:13px; color:#1e40af; font-weight:600;">📎 Klient dołączył plik</p>
                   <a href="${attachmentUrl}" target="_blank" style="display:inline-block; background-color:#2563eb; color:#ffffff; padding:8px 16px; text-decoration:none; border-radius:6px; font-size:13px; font-weight:bold;">Pobierz Załącznik</a>
                 </div>`
              : ""
          }

          <div style="margin-top: 30px;">
            <a href="tel:${lead.phone}" style="display:block; width:100%; box-sizing:border-box; background-color:${theme.primary}; color:#ffffff; padding:14px; text-align:center; text-decoration:none; border-radius:8px; font-weight:bold; font-size:16px; margin-bottom: 12px;">
              📞 Zadzwoń do Klienta
            </a>
            
            <a href="mailto:${lead.email}" style="display:block; width:100%; box-sizing:border-box; background-color:#ffffff; color:${theme.primary}; border:2px solid ${theme.border}; padding:14px; text-align:center; text-decoration:none; border-radius:8px; font-weight:600; font-size:16px;">
              ✉️ Odpisz na maila
            </a>
          </div>

        </div>
        
        <div style="background-color: #f8fafc; padding: 15px; text-align: center; border-top: 1px solid ${theme.border};">
          <p style="margin:0; font-size:11px; color:${theme.secondary};">System powiadomień MPE Instalacje</p>
        </div>
      </div>
    </body>
    </html>`;
};

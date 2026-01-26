import { Lead } from "@/types/types";
import { EMAIL_CONFIG } from "../constants";

export const getAdminEmailHtml = (lead: Lead) => {
  const servicesList = lead.service_type
    .map(
      (s) =>
        `<span style="display:inline-block; background:#2a2a2a; color:${EMAIL_CONFIG.accentColor}; padding:4px 10px; border-radius:5px; margin:2px; font-size:12px; border:1px solid ${EMAIL_CONFIG.accentColor};">${s}</span>`,
    )
    .join("");

  // Sprawdzamy czy istnieje URL zdjęcia/pliku
  const attachmentUrl = lead.file_url || (lead as any).photoUrl;

  return `
    <div style="background-color:${EMAIL_CONFIG.backgroundColor}; padding:40px 20px; font-family:sans-serif; color:#eeeeee;">
      <div style="max-width:600px; margin:0 auto; background:${EMAIL_CONFIG.cardColor}; border-radius:16px; overflow:hidden;">
        <div style="padding:30px; text-align:center; border-bottom:1px solid #333;">
          <img src="${EMAIL_CONFIG.logoUrl}" alt="MPE" style="height:40px;">
        </div>
        <div style="padding:40px;">
          <h1 style="color:${EMAIL_CONFIG.accentColor}; font-size:20px; text-transform:uppercase;">Nowe Zapytanie</h1>
          
          <div style="margin-bottom:20px;">
            <p style="margin:5px 0;"><strong>Klient:</strong> ${lead.name}</p>
            <p style="margin:5px 0;"><strong>Telefon:</strong> ${lead.phone}</p>
            <p style="margin:5px 0;"><strong>Email:</strong> ${lead.email}</p>
          </div>

          <div style="margin-top:20px;">
            <h2 style="font-size:14px; color:#aaa; margin-bottom:10px;">Wybrane usługi:</h2>
            ${servicesList}
          </div>

          ${
            lead.message
              ? `
            <div style="margin-top:20px; padding:15px; background:#252525; border-left:4px solid ${EMAIL_CONFIG.accentColor}; rounded-radius:4px;">
              <p style="margin:0 0 5px 0; font-size:12px; color:#aaa; text-transform:uppercase;">Wiadomość:</p>
              <p style="margin:0; font-size:14px; line-height:1.5;">${lead.message}</p>
            </div>`
              : ""
          }

          ${
            attachmentUrl
              ? `
            <div style="margin-top:20px; padding:15px; border:1px dashed #444; border-radius:8px; text-align:center;">
              <p style="margin:0 0 10px 0; font-size:13px; color:#aaa;">Do zgłoszenia dołączono plik:</p>
              <a href="${attachmentUrl}" 
                 target="_blank" 
                 style="display:inline-block; padding:10px 20px; background:${EMAIL_CONFIG.accentColor}; color:#000; text-decoration:none; font-weight:bold; border-radius:8px; font-size:14px;">
                Otwórz załącznik / zdjęcie
              </a>
            </div>`
              : ""
          }
        </div>
        <div style="padding:20px; text-align:center; font-size:12px; color:#666;">
          Wiadomość wygenerowana automatycznie przez system MPE Instalacje
        </div>
      </div>
    </div>`;
};

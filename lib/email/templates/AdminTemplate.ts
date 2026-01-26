import { Lead } from "@/types/types";
import { EMAIL_CONFIG } from "../constants";

export const getAdminEmailHtml = (lead: Lead) => {
  const servicesList = lead.service_type
    .map(
      (s) =>
        `<span style="display:inline-block; background:#2a2a2a; color:${EMAIL_CONFIG.accentColor}; padding:4px 10px; border-radius:5px; margin:2px; font-size:12px; border:1px solid ${EMAIL_CONFIG.accentColor};">${s}</span>`,
    )
    .join("");

  return `
    <div style="background-color:${EMAIL_CONFIG.backgroundColor}; padding:40px 20px; font-family:sans-serif; color:#eeeeee;">
      <div style="max-width:600px; margin:0 auto; background:${EMAIL_CONFIG.cardColor}; border-radius:16px; overflow:hidden;">
        <div style="padding:30px; text-align:center; border-bottom:1px solid #333;">
          <img src="${EMAIL_CONFIG.logoUrl}" alt="MPE" style="height:40px;">
        </div>
        <div style="padding:40px;">
          <h1 style="color:${EMAIL_CONFIG.accentColor}; font-size:20px; text-transform:uppercase;">Nowe Zapytanie</h1>
          <p><strong>Klient:</strong> ${lead.name}</p>
          <p><strong>Telefon:</strong> ${lead.phone}</p>
          <p><strong>Email:</strong> ${lead.email}</p>
          <div style="margin-top:20px;">
            <h2 style="font-size:14px; color:#aaa;">Wybrane usługi:</h2>
            ${servicesList}
          </div>
          ${
            lead.message
              ? `
            <div style="margin-top:20px; padding:15px; background:#252525; border-left:4px solid ${EMAIL_CONFIG.accentColor};">
              <p style="margin:0; font-size:14px;">${lead.message}</p>
            </div>`
              : ""
          }
        </div>
      </div>
    </div>`;
};

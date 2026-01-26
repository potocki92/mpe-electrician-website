import { Lead } from "@/types/types";
import { EMAIL_CONFIG } from "../constants";

export const getClientEmailHtml = (lead: Lead) => {

  return `
    <div style="background-color:#f4f4f4; padding:40px 20px; font-family:sans-serif; color:#333;">
      <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:16px; overflow:hidden; box-shadow:0 4px 15px rgba(0,0,0,0.05);">
        <div style="background:#111; padding:25px; text-align:center;">
          <img src="${EMAIL_CONFIG.logoUrl}" alt="MPE" style="height:45px;">
        </div>
        <div style="padding:40px;">
          <h1 style="font-size:22px; color:#111;">Dzień dobry, ${lead.name}!</h1>
          <p style="line-height:1.6; color:#555;">Dziękujemy za kontakt. Twoje zapytanie zostało zarejestrowane.</p>
          <div style="margin:30px 0; padding:25px; background:#f9f9f9; border-radius:12px; border:1px solid #eee;">
            <h3 style="margin:0; font-size:14px; color:#888; text-transform:uppercase;">Co dalej?</h3>
            <ul style="margin:10px 0; padding-left:20px; color:#444;">
              <li>Przeanalizujemy Twoje zgłoszenie</li>
              <li>Oddzwonimy w celu ustalenia szczegółów</li>
            </ul>
          </div>
          <p style="font-size:14px; color:#888;">Pozdrawiamy,<br><strong>Zespół MPE Instalacje</strong></p>
        </div>
      </div>
    </div>`;
};

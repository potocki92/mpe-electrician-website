import { Lead } from "@/types/types";

import { EMAIL_CONFIG } from "../constants";

export const getClientEmailHtml = (lead: Lead, serviceNames?: string[]) => {
  // Kolory marki - łatwe do zmiany w jednym miejscu
  const theme = {
    bg: "#f8fafc", // Bardzo jasny szary (tło)
    surface: "#ffffff", // Biały (karta)
    primary: "#0f172a", // Ciemny granat/czarny (nagłówek)
    accent: "#fbbf24", // Bursztynowy/Złoty (akcent elektryczny)
    textMain: "#334155", // Ciemny szary (tekst)
    textLight: "#64748b", // Jasny szary (drugorzędny)
    border: "#e2e8f0" // Delikatne obramowanie
  };

  const currentYear = new Date().getFullYear();

  return `
    <!DOCTYPE html>
    <html lang="pl">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Potwierdzenie zgłoszenia MPE</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: ${theme.bg}; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; -webkit-font-smoothing: antialiased;">
      
      <div style="max-width: 600px; margin: 40px auto; background-color: ${theme.surface}; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);">
        
        <div style="background-color: ${theme.primary}; padding: 32px 40px; text-align: center; border-bottom: 4px solid ${theme.accent};">
          <img src="${EMAIL_CONFIG.logoUrl}" alt="MPE Instalacje" style="height: 48px; display: block; margin: 0 auto;">
        </div>

        <div style="padding: 40px 40px 30px 40px;">
          <h1 style="margin: 0 0 16px 0; color: ${theme.primary}; font-size: 24px; font-weight: 700; line-height: 1.2;">
            Dzień dobry, ${lead.name}!
          </h1>
          
          <p style="margin: 0 0 24px 0; color: ${theme.textMain}; font-size: 16px; line-height: 1.6;">
            Dziękujemy za zainteresowanie usługami <strong>MPE Instalacje</strong>. Twoje zgłoszenie zostało pomyślnie zarejestrowane w naszym systemie.
          </p>

          <div style="background-color: #f1f5f9; border-left: 4px solid ${theme.accent}; padding: 20px; border-radius: 4px; margin: 30px 0;">
            <h3 style="margin: 0 0 12px 0; color: ${theme.primary}; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 700;">
              Co wydarzy się teraz?
            </h3>
            <ul style="margin: 0; padding-left: 20px; color: ${theme.textMain}; font-size: 15px; line-height: 1.6;">
              <li style="margin-bottom: 8px;">Nasi specjaliści przeanalizują Twoje zapytanie.</li>
              <li style="margin-bottom: 0;">Skontaktujemy się z Tobą telefonicznie (zazwyczaj w ciągu 24h) w celu omówienia szczegółów i wyceny.</li>
            </ul>
          </div>

          <p style="margin: 0; color: ${theme.textMain}; font-size: 16px; line-height: 1.6;">
            W międzyczasie zachęcamy do odwiedzenia naszej strony internetowej i zapoznania się z realizacjami.
          </p>
        </div>

        <div style="background-color: ${theme.bg}; padding: 30px 40px; text-align: center; border-top: 1px solid ${theme.border};">
          <p style="margin: 0 0 10px 0; font-size: 14px; font-weight: 600; color: ${theme.primary};">
            Zespół MPE Instalacje
          </p>
          
          <p style="margin: 0 0 20px 0; font-size: 13px; color: ${theme.textLight};">
            <a href="mailto:kontakt@mpe-instalacje.pl" style="color: ${theme.textLight}; text-decoration: none;">kontakt@mpe-instalacje.pl</a> 
            &nbsp;|&nbsp; 
            <a href="tel:+48000000000" style="color: ${theme.textLight}; text-decoration: none;">+48 000 000 000</a>
          </p>

          <p style="margin: 0; font-size: 11px; color: #94a3b8;">
            &copy; ${currentYear} MPE Instalacje. Wszelkie prawa zastrzeżone.<br>
            Wiadomość wygenerowana automatycznie. Prosimy na nią nie odpowiadać.
          </p>
        </div>

      </div>
      
      <div style="height: 40px;"></div>
      
    </body>
    </html>`;
};
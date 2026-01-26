import { Lead } from "@/types/types";
import { resend } from "./resend";

export async function sendAdminEmail(lead: Lead) {
  const servicesList = lead.service_type
    .map(
      (s) =>
        `<span style="display:inline-block; background:#2a2a2a; color:#FBBF24; padding:4px 10px; border-radius:5px; margin:2px; font-size:12px; border:1px solid #FBBF24;">${s}</span>`,
    )
    .join("");

  // PODMIEŃ TEN ADRES NA SWOJA DOMENĘ
  const logoUrl =
    "https://v0-electrician-website-design-flame.vercel.app/images/logo.png";

  return resend.emails.send({
    from: "MPE System <onboarding@resend.dev>",
    to: process.env.NEXT_PUBLIC_ADMIN_EMAIL || "twoj@email.pl",
    replyTo: lead.email,
    subject: `⚡ NOWY LEAD: ${lead.name}`,
    html: `
    <div style="background-color:#0f0f0f; padding:40px 20px; font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif; color:#eeeeee;">
      <div style="max-width:600px; margin:0 auto; background:#1a1a1a; border-radius:16px; overflow:hidden; border:1px solid #333; box-shadow:0 10px 30px rgba(0,0,0,0.5);">
        
        <div style="background:#000; padding:20px; text-align:center; border-bottom:2px solid #FBBF24;">
          <img src="${logoUrl}" alt="MPE Logo" style="height:50px; width:auto; display:block; margin:0 auto;">
        </div>
        
        <div style="padding:40px;">
          <h1 style="color:#FBBF24; font-size:20px; text-transform:uppercase; margin-bottom:20px;">Nowe Zapytanie</h1>
          
          <div style="margin-bottom:30px;">
            <p style="margin:10px 0;"><strong>Klient:</strong> ${lead.name}</p>
            <p style="margin:10px 0;"><strong>Telefon:</strong> <a href="tel:${lead.phone}" style="color:#FBBF24; text-decoration:none;">${lead.phone}</a></p>
            <p style="margin:10px 0;"><strong>Email:</strong> <a href="mailto:${lead.email}" style="color:#FBBF24; text-decoration:none;">${lead.email}</a></p>
          </div>

          <div style="margin-bottom:30px;">
            <h2 style="color:#FBBF24; font-size:16px; margin-bottom:10px;">Wybrane usługi:</h2>
            <div>${servicesList}</div>
          </div>

          ${
            lead.message
              ? `
          <div style="background:#252525; padding:20px; border-radius:10px; border-left:4px solid #FBBF24;">
            <p style="margin:0; font-size:14px; color:#aaa;">Wiadomość:</p>
            <p style="margin:10px 0 0; color:#fff;">${lead.message}</p>
          </div>`
              : ""
          }

          <div style="text-align:center; margin-top:40px;">
            <a href="tel:${lead.phone}" style="background:#FBBF24; color:#000; padding:15px 30px; border-radius:8px; text-decoration:none; font-weight:bold; display:inline-block;">ZADZWOŃ TERAZ</a>
          </div>
        </div>
      </div>
    </div>
    `,
  });
}

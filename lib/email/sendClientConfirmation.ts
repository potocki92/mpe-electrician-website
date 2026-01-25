import { Lead } from "@/types/types";
import { resend } from "./resend";

export async function sendClientConfirmation(lead: Lead) {
  // PODMIEŃ TEN ADRES NA SWOJA DOMENĘ
  const logoUrl =
    "https://v0-electrician-website-design-flame.vercel.app/images/logo.png";

  return resend.emails.send({
    from: "MPE Instalacje <onboarding@resend.dev>",
    to: lead.email,
    subject: "Potwierdzenie otrzymania zapytania - MPE Instalacje",
    html: `
    <div style="background-color:#f4f4f4; padding:40px 20px; font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif; color:#333;">
      <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:16px; overflow:hidden; box-shadow:0 4px 15px rgba(0,0,0,0.05);">
        
        <div style="background:#111; padding:25px; text-align:center;">
          <img src="${logoUrl}" alt="MPE Instalacje Elektryczne" style="height:45px; width:auto;">
        </div>
        
        <div style="padding:40px;">
          <h1 style="font-size:22px; color:#111;">Dzień dobry, ${lead.name.split(" ")[0]}!</h1>
          <p style="font-size:16px; line-height:1.6; color:#555;">
            Dziękujemy za kontakt. Potwierdzamy, że Twoje zapytanie dotyczące usług elektrycznych zostało poprawnie przesłane.
          </p>
          
          <div style="margin:30px 0; padding:25px; background:#f9f9f9; border-radius:12px; border:1px solid #eee;">
            <h3 style="margin-top:0; font-size:14px; color:#888; text-transform:uppercase;">Co teraz?</h3>
            <ul style="margin:10px 0; padding-left:20px; color:#444;">
              <li>Przeanalizujemy Twoje zapytanie</li>
              <li>Oddzwonimy w celu umówienia wyceny</li>
            </ul>
          </div>

          <p style="font-size:14px; color:#888;">
            Zespół MPE Instalacje Elektryczne<br>
            <strong style="color:#111;">${process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER}</strong>
          </p>
        </div>
        
        <div style="background:#111; padding:20px; text-align:center; color:#666; font-size:12px;">
          &copy; ${new Date().getFullYear()} MPE Instalacje Elektryczne. Wszystkie prawa zastrzeżone.
        </div>
      </div>
    </div>
    `,
  });
}

import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

const serviceTypeLabels: Record<string, string> = {
  wiring: "Układanie przewodów",
  "sockets-lamps": "Montaż gniazdek i lamp",
  modernization: "Modernizacja starych instalacji",
  renovation: "Wsparcie przy remontach",
  installation: "Instalacje od podstaw",
  other: "Inne",
};

export async function POST(request: NextRequest) {
  try {
    const { lead } = await request.json();

    if (!lead) {
      return NextResponse.json(
        { error: "Lead data is required" },
        { status: 400 },
      );
    }

    const { data, error } = await resend.emails.send({
      from: "MPE Instalacje Elektryczne <onboarding@resend.dev>",
      to: `${CONTACT_EMAIL}`,
      subject: `Nowe zapytanie: ${lead.name} - ${serviceTypeLabels[lead.serviceType] || lead.serviceType}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #1a1a1a; color: #f5f5f5; padding: 40px 20px; margin: 0;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #262626; border-radius: 12px; overflow: hidden; border: 1px solid #333;">
              <!-- Header -->
              <div style="background-color: #FBBF24; padding: 24px; text-align: center;">
                <h1 style="color: #1a1a1a; margin: 0; font-size: 24px; font-weight: bold;">Nowe zapytanie od klienta</h1>
              </div>
              
              <!-- Content -->
              <div style="padding: 32px;">
                <!-- Client Info -->
                <div style="margin-bottom: 24px;">
                  <h2 style="color: #FBBF24; font-size: 18px; margin: 0 0 16px 0; border-bottom: 1px solid #333; padding-bottom: 8px;">Dane kontaktowe</h2>
                  <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                      <td style="padding: 8px 0; color: #888; width: 120px;">Imię:</td>
                      <td style="padding: 8px 0; color: #f5f5f5; font-weight: 500;">${lead.name}</td>
                    </tr>
                    <tr>
                      <td style="padding: 8px 0; color: #888;">Telefon:</td>
                      <td style="padding: 8px 0;">
                        <a href="tel:${lead.phone}" style="color: #FBBF24; text-decoration: none;">${lead.phone}</a>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 8px 0; color: #888;">Email:</td>
                      <td style="padding: 8px 0;">
                        <a href="mailto:${lead.email}" style="color: #FBBF24; text-decoration: none;">${lead.email}</a>
                      </td>
                    </tr>
                  </table>
                </div>
                
                <!-- Service Details -->
                <div style="margin-bottom: 24px;">
                  <h2 style="color: #FBBF24; font-size: 18px; margin: 0 0 16px 0; border-bottom: 1px solid #333; padding-bottom: 8px;">Szczegóły usługi</h2>
                  <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                      <td style="padding: 8px 0; color: #888; width: 120px;">Rodzaj:</td>
                      <td style="padding: 8px 0; color: #f5f5f5;">${serviceTypeLabels[lead.serviceType] || lead.serviceType || "Nie podano"}</td>
                    </tr>
                    <tr>
                      <td style="padding: 8px 0; color: #888;">Pref. data:</td>
                      <td style="padding: 8px 0; color: #f5f5f5;">${lead.preferredDate || "Nie podano"}</td>
                    </tr>
                  </table>
                </div>
                
                <!-- Message -->
                ${
                  lead.message
                    ? `
                <div style="margin-bottom: 24px;">
                  <h2 style="color: #FBBF24; font-size: 18px; margin: 0 0 16px 0; border-bottom: 1px solid #333; padding-bottom: 8px;">Wiadomość</h2>
                  <p style="color: #ccc; line-height: 1.6; margin: 0; background-color: #1a1a1a; padding: 16px; border-radius: 8px;">${lead.message}</p>
                </div>
                `
                    : ""
                }
                
                <!-- Photo -->
                ${
                  lead.photoUrl
                    ? `
                <div style="margin-bottom: 24px;">
                  <h2 style="color: #FBBF24; font-size: 18px; margin: 0 0 16px 0; border-bottom: 1px solid #333; padding-bottom: 8px;">Zdjęcie instalacji</h2>
                  <a href="${lead.photoUrl}" style="color: #FBBF24; text-decoration: none;">Zobacz załączone zdjęcie</a>
                </div>
                `
                    : ""
                }
                
                <!-- CTA -->
                <div style="text-align: center; margin-top: 32px;">
                  <a href="tel:${lead.phone}" style="display: inline-block; background-color: #FBBF24; color: #1a1a1a; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold;">Zadzwoń teraz</a>
                </div>
              </div>
              
              <!-- Footer -->
              <div style="background-color: #1a1a1a; padding: 20px; text-align: center; border-top: 1px solid #333;">
                <p style="color: #666; font-size: 12px; margin: 0;">Solidne Usługi Elektryczne | Automatyczne powiadomienie</p>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, messageId: data?.id });
  } catch (error) {
    console.error("Email notification error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

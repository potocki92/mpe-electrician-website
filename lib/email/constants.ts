export const EMAIL_CONFIG = {
  // Gdy zweryfikujesz domenę, zmienisz tylko te dwa pola:
  fromAdmin: "MPE System <onboarding@resend.dev>",
  fromClient: "MPE Instalacje <onboarding@resend.dev>",

  adminEmail:
    process.env.NEXT_PUBLIC_ADMIN_EMAIL || "mateusz.potocki92@gmail.com",

  logoUrl:
    "https://v0-electrician-website-design-flame.vercel.app/images/logo.png",
  accentColor: "#FBBF24",
  backgroundColor: "#0f0f0f",
  cardColor: "#1a1a1a",
};

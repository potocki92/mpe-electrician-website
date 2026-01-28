import { Phone, Mail, MapPin, Lock } from "lucide-react";
import Link from "next/link";
import { Avatar } from "./avatar";

const CONTACT_TELEPHONE_NUMBER = process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER;
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Avatar />
            <p className="text-sm text-muted-foreground">
              Profesjonalne usługi elektryczne na Dolnym Śląsku
realizowane według niemieckich standardów jakości.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Kontakt</h4>
            <div className="space-y-3">
              <a
                href={`tel:${CONTACT_TELEPHONE_NUMBER}`}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                {CONTACT_TELEPHONE_NUMBER}
              </a>
              <a
                href="mailto:mateusz.potocki92@gmail.com"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
                {CONTACT_EMAIL}
              </a>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
  <MapPin className="w-4 h-4" />
  Dolny Śląsk • Wrocław i okolice
</div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Usługi</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
  <li>Instalacje elektryczne – Dolny Śląsk</li>
  <li>Montaż gniazdek i oświetlenia</li>
  <li>Modernizacja rozdzielnic elektrycznych</li>
  <li>Pomiary elektryczne i odbiorcze</li>
</ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} MPE Instalacje Elektryczne.
            Mateusz Potocki.
          </p>
          <Link
            href="/admin"
            rel="nofollow"
            className="text-xs text-muted-foreground/50 hover:text-muted-foreground flex items-center gap-1 transition-colors"
          >
            <Lock className="w-3 h-3" />
            Panel admin
          </Link>
        </div>
      </div>
    </footer>
  );
}

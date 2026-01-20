import { Zap, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary/10 p-2 rounded-lg border border-primary/20">
                <Zap className="w-5 h-5 text-primary" />
              </div>
              <div>
                <span className="font-bold text-foreground">MPE</span>
                <span className="text-xs text-muted-foreground block -mt-0.5">
                  Instalacje Elektryczne
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Profesjonalne usługi elektryczne z niemieckim standardem jakości.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Kontakt</h4>
            <div className="space-y-3">
              <a
                href="tel:+48123456789"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                +48 123 456 789
              </a>
              <a
                href="mailto:mateusz.potocki92@gmail.com"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
                mateusz.potocki92@gmail.com
              </a>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                Polska
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Usługi</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Montaż osprzętu</li>
              <li>Układanie instalacji</li>
              <li>Modernizacja rozdzielni</li>
              <li>Oświetlenie LED</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} MPE Instalacje Elektryczne. Mateusz
            Potocki.
          </p>
        </div>
      </div>
    </footer>
  );
}

import { ArrowLeft } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import { ConsentSettings } from "@/components/consent/ConsentSettings";
export const metadata: Metadata = {
  title: "Polityka prywatności",
  description:
    "Informacje o przetwarzaniu danych osobowych i zasadach kontaktu w MPE Instalacje Elektryczne.",
  alternates: { canonical: "/polityka-prywatnosci" },
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 py-20 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Przycisk powrotu */}
        <Link
          href="/"
          className="flex items-center gap-2 text-zinc-500 hover:text-yellow-500 transition-colors mb-12 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Powrót do strony głównej
        </Link>

        <h1 className="text-4xl font-bold text-white mb-8">
          Polityka <span className="text-yellow-500">Prywatności</span>
        </h1>

        <div className="space-y-8 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">
              1. Informacje ogólne
            </h2>
            <p>
              Niniejsza Polityka Prywatności określa zasady przetwarzania i
              ochrony danych osobowych przekazywanych przez Użytkowników w
              związku z korzystaniem z formularza wyceny. Administratorem danych
              jest Twoja Nazwa Firmy z siedzibą w Twoim Mieście.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">
              2. Zakres zbieranych danych
            </h2>
            <p>
              Przetwarzamy dane dobrowolnie podane w formularzu, w celu
              przygotowania oferty:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-zinc-400">
              <li>Imię i nazwisko</li>
              <li>Adres e-mail</li>
              <li>Numer telefonu</li>
              <li>Adres realizacji zlecenia</li>
              <li>Szczegóły dotyczące instalacji i przesłane pliki</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">
              3. Cel przetwarzania
            </h2>
            <p>
              Twoje dane są przetwarzane wyłącznie w celu przygotowania darmowej
              wyceny oraz kontaktu telefonicznego lub mailowego w celu omówienia
              szczegółów zlecenia. Nie przesyłamy spamu ani ofert marketingowych
              bez wyraźnej zgody.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">
              4. Bezpieczeństwo
            </h2>
            <p>
              Wszystkie dane są przesyłane za pomocą bezpiecznego protokołu
              szyfrowania SSL. Dbamy o to, aby Twoje informacje były
              przechowywane zgodnie z najwyższymi standardami bezpieczeństwa
              RODO.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">
              5. Twoje prawa
            </h2>
            <p>
              Masz prawo do wglądu w swoje dane, ich poprawiania, żądania
              ograniczenia przetwarzania lub całkowitego usunięcia danych z
              naszej bazy. W tym celu skontaktuj się z nami pod adresem:{" "}
              <span className="text-yellow-500 underline cursor-pointer">
                kontakt@twojadomena.pl
              </span>
              .
            </p>
          </section>
        </div>

        <div className="mt-8"><ConsentSettings /></div>
        <footer className="mt-20 pt-8 border-t border-white/5 text-zinc-600 text-sm italic">
          Ostatnia aktualizacja: {new Date().toLocaleDateString("pl-PL")} r.
        </footer>
      </div>
    </div>
  );
}

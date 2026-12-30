import { ArrowLeft } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import { ConsentSettings } from "@/components/consent/ConsentSettings";
export const metadata: Metadata = {
  title: "Polityka prywatności",
  description:
    "Informacje o przetwarzaniu danych osobowych i zasadach kontaktu w MPE Instalacje Elektryczne.",
  openGraph:{title:"Polityka prywatności | MPE",url:"/polityka-prywatnosci",locale:"pl_PL",type:"website"},
  alternates: { canonical: "/polityka-prywatnosci" },
};

export default function PrivacyPolicy() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();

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
              związku z korzystaniem z formularza wyceny.
            </p>
            <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-5 sm:p-6">
              <p className="text-sm font-medium text-zinc-400">Administrator danych osobowych</p>
              <p className="mt-2 font-semibold text-white">MPE- INSTALACJE ELEKTRYCZNE Mateusz Potocki</p>
              <address className="mt-2 not-italic text-zinc-300">
                <p>ul. Cicha 5/4</p>
                <p>59-700 Bolesławiec</p>
              </address>
              <dl className="mt-3 space-y-1 text-sm">
                <div className="flex gap-2"><dt className="text-zinc-400">NIP:</dt><dd>6121889056</dd></div>
                <div className="flex gap-2"><dt className="text-zinc-400">REGON:</dt><dd>540677492</dd></div>
              </dl>
              {contactEmail && <p className="mt-3 break-all text-sm">E-mail: <a className="text-yellow-500 underline" href={`mailto:${contactEmail}`}>{contactEmail}</a></p>}
            </div>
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
              Dane z formularza są przetwarzane w celu przygotowania darmowej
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
            <p className="mt-3">
              Aby ograniczyć nadużycia w API statystyk, stosujemy pseudonimizowany
              identyfikator sieci utworzony za pomocą skrótu kryptograficznego
              adresu IP lub prefiksu IPv6. Liczniki dotyczą krótkich okien
              czasowych (do godziny), a wygasłe wpisy są usuwane podczas kolejnych
              żądań. Identyfikator nie jest zapisywany w tabeli zdarzeń
              analitycznych.
            </p>
            <p className="mt-3">
              Po wyrażeniu zgody na analitykę zliczamy kliknięcia telefonu i WhatsAppa
              oraz sprawdzamy, na którym etapie kończy się wypełnianie formularza.
              Losowy identyfikator próby przechowujemy w pamięci sesji przeglądarki.
              Do tych statystyk nie przekazujemy treści pól ani danych kontaktowych.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">
              5. Twoje prawa
            </h2>
            <p>
              Masz prawo do wglądu w swoje dane, ich poprawiania, żądania
              ograniczenia przetwarzania lub całkowitego usunięcia danych z
              naszej bazy. W tym celu skontaktuj się z administratorem danych
              pod adresem korespondencyjnym wskazanym w punkcie 1
              {contactEmail && <> lub pocztą elektroniczną: <a className="break-all text-yellow-500 underline" href={`mailto:${contactEmail}`}>{contactEmail}</a></>}.
            </p>
          </section>
        </div>

        <div className="mt-8"><ConsentSettings /></div>
        <footer className="mt-20 pt-8 border-t border-white/5 text-zinc-600 text-sm italic">
          Ostatnia aktualizacja: <time dateTime="2026-12-30">30.12.2026</time> r.
        </footer>
      </div>
    </div>
  );
}

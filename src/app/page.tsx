"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white border-b border-black">
        <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
          <Link
            href="/"
            className="text-xl font-bold tracking-tighter flex items-center gap-3"
          >
            <Image
              className="md:hidden"
              src="/nazwa.png"
              alt="logo"
              width={40}
              height={40}
            ></Image>
            SIMPLE MEDIA
          </Link>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex flex-col justify-center items-center w-8 h-8 space-y-1"
            >
              <span
                className={`block w-6 h-0.5 bg-black transition-transform ${
                  isMenuOpen ? "rotate-45 translate-y-1.5" : ""
                }`}
              ></span>
              <span
                className={`block w-6 h-0.5 bg-black transition-opacity ${
                  isMenuOpen ? "opacity-0" : ""
                }`}
              ></span>
              <span
                className={`block w-6 h-0.5 bg-black transition-transform ${
                  isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
                }`}
              ></span>
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link
              href="#jak-dzialamy"
              className="text-sm uppercase tracking-widest hover:text-red-600 transition-colors"
            >
              Jak działamy
            </Link>
            <Link
              href="#o-nas"
              className="text-sm uppercase tracking-widest hover:text-red-600 transition-colors"
            >
              O nas
            </Link>
            <Link
              href="#portfolio"
              className="text-sm uppercase tracking-widest hover:text-red-600 transition-colors"
            >
              Portfolio
            </Link>
            <Link
              href="#kontakt"
              className="text-sm uppercase tracking-widest hover:text-red-600 transition-colors"
            >
              Kontakt
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden bg-white border-t border-black transition-all duration-300 ${
            isMenuOpen
              ? "max-h-64 opacity-100"
              : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="px-4 py-4 space-y-4">
            <Link
              href="#jak-dzialamy"
              className="block text-sm uppercase tracking-widest hover:text-red-600 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Jak działamy
            </Link>
            <Link
              href="#o-nas"
              className="block text-sm uppercase tracking-widest hover:text-red-600 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              O nas
            </Link>
            <Link
              href="#portfolio"
              className="block text-sm uppercase tracking-widest hover:text-red-600 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Portfolio
            </Link>
            <Link
              href="#kontakt"
              className="block text-sm uppercase tracking-widest hover:text-red-600 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Kontakt
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-8 container mx-auto">
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-8 mb-8 md:mb-0">
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-6 font-manrope">
              SIMPLE
              <br />
              MEDIA
            </h1>
            <p className="text-xl max-w-2xl leading-relaxed">
              Aby osiągnąć cel, potrzebny jest plan i regularność. A my bierzemy
              odpowiedzialność za to, aby wszystko poszło zgodnie z planem.
            </p>
          </div>
          <div className="col-span-12 md:col-span-4 flex items-center justify-center">
            <Image
              className="w-[400px] h-[400px] object-cover"
              src="/nazwa.png"
              alt="logo"
              width={96}
              height={96}
            />
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section
        id="jak-dzialamy"
        className="py-20 px-4 md:px-8 bg-black text-white"
      >
        <div className="container mx-auto">
          <h2 className="text-6xl font-bold tracking-tighter mb-12 font-manrope">
            JAK DZIAŁAMY
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="group">
              <div className="aspect-square bg-white mb-4 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center bg-neutral-100 group-hover:bg-red-600 transition-colors duration-300">
                  <span className="text-black text-8xl font-bold">01</span>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Analiza i strategia</h3>
              <p className="text-neutral-400">
                Poznajemy Twoją firmę, analizujemy rynek i konkurencję, ustalamy
                cele i strategię działania
              </p>
            </div>

            {/* Step 2 */}
            <div className="group">
              <div className="aspect-square bg-white mb-4 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center bg-neutral-100 group-hover:bg-red-600 transition-colors duration-300">
                  <span className="text-black text-8xl font-bold">02</span>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Realizacja i wdrożenie</h3>
              <p className="text-neutral-400">
                Tworzymy materiały, uruchamiamy kampanie i wdrażamy zaplanowane
                działania marketingowe
              </p>
            </div>

            {/* Step 3 */}
            <div className="group">
              <div className="aspect-square bg-white mb-4 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center bg-neutral-100 group-hover:bg-red-600 transition-colors duration-300">
                  <span className="text-black text-8xl font-bold">03</span>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">
                Monitoring i optymalizacja
              </h3>
              <p className="text-neutral-400">
                Śledzimy wyniki, analizujemy efektywność i optymalizujemy
                działania dla lepszych rezultatów
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="o-nas" className="py-20 px-4 md:px-8 bg-neutral-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-5">
              <h2 className="text-6xl font-bold tracking-tighter mb-8 font-manrope">
                O NAS
              </h2>
              <div className="aspect-[4/5] bg-neutral-200 relative mb-8 md:mb-0">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                  <span className="text-2xl font-bold text-neutral-500">
                    POZNAJ NAS!
                  </span>
                </div>
              </div>
            </div>
            <div className="col-span-12 md:col-span-7 md:pt-24">
              <p className="text-xl mb-6">
                Cześć! Naszą misją jest pomaganie markom i spełnianie marzeń
                przedsiębiorców.
              </p>
              <p className="mb-6">
                Poprzez ustalenie odpowiedniej strategii i wprowadzenie działań
                jesteśmy w stanie skutecznie osiągnąć zaplanowany cel.
              </p>
              <p className="mb-6 font-bold">
                Marketing, który naprawdę działa. Bez zbędnych obietnic – tylko
                konkretne efekty.
              </p>
              <div className="mt-12">
                <p className="text-sm uppercase tracking-widest mb-4">
                  Możliwość współpracy z Googlerami
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4 md:px-8">
        <div className="container mx-auto">
          <h2 className="text-6xl font-bold tracking-tighter mb-12 font-manrope">
            PORTFOLIO
          </h2>

          <div className="space-y-20">
            {/* Service 1 Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-4xl font-bold mb-6 font-manrope">
                  01 — Social media w pełnym zakresie
                </h3>
                <p className="text-xl mb-6 font-bold">
                  ZAJMIJ SIĘ SWOJĄ FIRMĄ, A MY ZADBAMY, ABY BYŁA WIDOCZNA W
                  SOCIAL MEDIA.
                </p>
                <ul className="space-y-3 text-lg">
                  <li>
                    • Prowadzenie social mediów w pełnym zakresie z nastawieniem
                    na cel
                  </li>
                  <li>
                    • Audyt, analiza dotychczasowych działań, badanie
                    konkurencji
                  </li>
                  <li>
                    • Ustalenie celu, wyróżnika, dalszego planu działań - krok
                    po kroku
                  </li>
                  <li>
                    • Tworzenie materiałów, kampanii reklamowych, rolek, grafik,
                    zdjęć
                  </li>
                  <li>• Ustawienie reklam Meta Ads</li>
                  <li>• Analiza działań i raportowanie</li>
                </ul>
              </div>
              <div className="aspect-square bg-neutral-100 flex items-center justify-center">
                <span className="text-6xl font-bold text-neutral-400">SM</span>
              </div>
            </div>

            {/* Service 2 Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="aspect-square bg-neutral-100 flex items-center justify-center order-2 md:order-1">
                <span className="text-6xl font-bold text-neutral-400">GD</span>
              </div>
              <div className="order-1 md:order-2">
                <h3 className="text-4xl font-bold mb-6 font-manrope">
                  02 — Projekty graficzne
                </h3>
                <ul className="space-y-3 text-lg">
                  <li>• Wizytówki</li>
                  <li>• Ulotki</li>
                  <li>• Rollup</li>
                  <li>• Billboard</li>
                  <li>• Grafiki pod kampanie</li>
                  <li>
                    • Księga znaku - wzór wizualny, plan kolorystyczny/design
                    system
                  </li>
                </ul>
              </div>
            </div>

            {/* Service 3 Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-4xl font-bold mb-6 font-manrope">
                  03 — Strategie marketingowe i audyt
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-bold mb-2">
                      Analiza rynku i konkurencji
                    </h4>
                    <ul className="space-y-1 text-lg ml-4">
                      <li>• Identyfikacja grupy docelowej</li>
                      <li>• Badanie trendów branżowych</li>
                      <li>• Analiza działań konkurencji</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">
                      Pozycjonowanie marki
                    </h4>
                    <ul className="space-y-1 text-lg ml-4">
                      <li>• Określenie wyróżników marki (USP)</li>
                      <li>• Definicja wartości i misji firmy</li>
                      <li>• Dobór kanałów komunikacji</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">
                      Planowanie treści i kampanii
                    </h4>
                    <ul className="space-y-1 text-lg ml-4">
                      <li>• Kalendarz contentowy</li>
                      <li>• Kampanie sezonowe i okolicznościowe</li>
                      <li>• Budżetowanie i harmonogram</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="aspect-square bg-neutral-100 flex items-center justify-center">
                <span className="text-6xl font-bold text-neutral-400">MS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 md:px-8 bg-neutral-50">
        <div className="container mx-auto">
          <h2 className="text-6xl font-bold tracking-tighter mb-12 font-manrope">
            FAQ
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-8">
              <div>
                <h3 className="font-bold mb-3">
                  1. Ile trwa przygotowanie kampanii?
                </h3>
                <p className="text-sm">
                  Czas przygotowania kampanii zależy od jej zakresu. Proste
                  kampanie social media jesteśmy w stanie przygotować w ciągu
                  3-7 dni roboczych. Bardziej rozbudowane projekty mogą wymagać
                  2-3 tygodni.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-3">
                  2. Czy mogę zobaczyć projekty przed publikacją?
                </h3>
                <p className="text-sm">
                  Tak — każdy materiał trafia do akceptacji przed publikacją.
                  Zależy nam na tym, żeby kampania w 100% oddawała charakter
                  Twojej marki.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-3">
                  3. Jakie będą efekty kampanii?
                </h3>
                <p className="text-sm">
                  Celem każdej kampanii są konkretne efekty — więcej zapytań,
                  sprzedaży lub rozpoznawalności marki. Na etapie planowania
                  określamy wspólnie mierzalne cele i KPI.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-3">
                  4. Ile czasu potrzeba, żeby zobaczyć efekty?
                </h3>
                <p className="text-sm">
                  Przy kampaniach płatnych pierwsze efekty widać już po kilku
                  dniach. Na pełne wyniki i ocenę skuteczności zwykle potrzeba
                  2-4 tygodni.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-3">
                  5. Jak wygląda komunikacja z Waszą agencją?
                </h3>
                <p className="text-sm">
                  Masz bezpośredni kontakt z dedykowaną osobą — telefon, e-mail,
                  WhatsApp lub Messenger — tak jak Ci wygodnie.
                </p>
              </div>
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="font-bold mb-3">
                  6. Jak często przesyłacie raporty z wynikami?
                </h3>
                <p className="text-sm">
                  Raporty przesyłamy regularnie — najczęściej raz w miesiącu lub
                  częściej, jeśli taka forma jest dla Ciebie wygodna.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-3">
                  7. Czy podpisujemy umowę? Na jak długo?
                </h3>
                <p className="text-sm">
                  Tak, dla jasnych zasad współpracy podpisujemy prostą,
                  przejrzystą umowę. Na co najmniej na 3 miesiące, z możliwością
                  przedłużenia lub wypowiedzenia z wyprzedzeniem.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-3">
                  8. Czy analizujecie działania mojej konkurencji?
                </h3>
                <p className="text-sm">
                  Tak — analiza konkurencji to podstawa skutecznej kampanii.
                  Sprawdzamy, jakie działania prowadzą inne firmy z Twojej
                  branży i proponujemy lepsze rozwiązania.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-3">
                  9. Co, jeśli kampania nie przyniesie efektów?
                </h3>
                <p className="text-sm">
                  Marketing to inwestycja, a my bierzemy odpowiedzialność za
                  swoje działania. Monitorujemy kampanie na bieżąco i jeśli coś
                  nie działa — zmieniamy strategię.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-3">
                  10. Jak reagujecie na kryzysy wizerunkowe?
                </h3>
                <p className="text-sm">
                  Jeśli pojawi się problem wizerunkowy — reagujemy szybko i
                  profesjonalnie. Przygotowujemy odpowiednie komunikaty,
                  pomagamy zażegnać kryzys i odbudować zaufanie.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="kontakt"
        className="py-20 px-4 md:px-8 bg-red-600 text-white"
      >
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-6xl font-bold tracking-tighter mb-8 font-manrope">
                KONTAKT
              </h2>
              <p className="text-xl mb-8">
                Zainteresowany współpracą? Porozmawiajmy o Twoim projekcie.
              </p>
              <div className="space-y-4">
                <p className="flex items-center">
                  <span className="w-24 text-sm uppercase tracking-widest">
                    Email
                  </span>
                  <a
                    href="mailto:kontakt@simplemedia.pl"
                    className="hover:underline"
                  >
                    kontakt@simplemedia.pl
                  </a>
                </p>
                <p className="flex items-center">
                  <span className="w-24 text-sm uppercase tracking-widest">
                    Telefon
                  </span>
                  <a href="tel:+48123456789" className="hover:underline">
                    +48 123 456 789
                  </a>
                </p>
                <p className="flex items-center">
                  <span className="w-24 text-sm uppercase tracking-widest">
                    Lokalizacja
                  </span>
                  <span>Warszawa, Polska</span>
                </p>
              </div>
            </div>
            <div>
              <form className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm uppercase tracking-widest mb-2"
                  >
                    Imię i nazwisko
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full bg-transparent border-b-2 border-white py-2 px-0 focus:outline-none focus:border-black placeholder-white/50"
                    placeholder="Twoje imię i nazwisko"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm uppercase tracking-widest mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full bg-transparent border-b-2 border-white py-2 px-0 focus:outline-none focus:border-black placeholder-white/50"
                    placeholder="Twój email"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm uppercase tracking-widest mb-2"
                  >
                    Wiadomość
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full bg-transparent border-b-2 border-white py-2 px-0 focus:outline-none focus:border-black placeholder-white/50"
                    placeholder="Twoja wiadomość"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="mt-8 px-8 py-3 bg-black text-white text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
                >
                  Wyślij wiadomość
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 md:px-8 bg-black text-white">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm mb-4 md:mb-0">
            © 2025 Simple Media. Wszystkie prawa zastrzeżone.
          </p>
          <div className="flex space-x-8">
            <a
              href="#"
              className="text-sm uppercase tracking-widest hover:text-red-600 transition-colors"
            >
              Instagram
            </a>
            <a
              href="#"
              className="text-sm uppercase tracking-widest hover:text-red-600 transition-colors"
            >
              Facebook
            </a>
            <a
              href="#"
              className="text-sm uppercase tracking-widest hover:text-red-600 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

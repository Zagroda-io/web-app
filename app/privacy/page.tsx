import type { Metadata } from "next"

import { B, LegalDocument, LegalSection, Ol, Ph, Ul } from "@/components/legal/legal-document"

export const metadata: Metadata = {
  title: "Polityka prywatności — Zagroda",
  description: "Jakie dane zbieramy, po co, komu je przekazujemy i jakie masz prawa.",
}

const TOC = [
  { id: "p1", title: "Administrator" },
  { id: "p2", title: "Jakie dane zbieramy" },
  { id: "p3", title: "Cele i podstawy prawne" },
  { id: "p4", title: "Kamery w oborze" },
  { id: "p5", title: "Komu przekazujemy dane" },
  { id: "p6", title: "Przekazywanie poza EOG" },
  { id: "p7", title: "Jak długo przechowujemy dane" },
  { id: "p8", title: "Twoje prawa" },
  { id: "p9", title: "Pliki cookies" },
  { id: "p10", title: "Bezpieczeństwo" },
  { id: "p11", title: "Zmiany polityki" },
]

const BASIS = [
  { cel: "Prowadzenie konta i świadczenie usługi", podstawa: "art. 6 ust. 1 lit. b — umowa" },
  { cel: "Wysyłanie alertów: push, SMS, e-mail", podstawa: "art. 6 ust. 1 lit. b — umowa" },
  { cel: "Rozliczenia i faktury", podstawa: "art. 6 ust. 1 lit. c — obowiązek prawny" },
  {
    cel: "Bezpieczeństwo konta i zapobieganie nadużyciom",
    podstawa: "art. 6 ust. 1 lit. f — prawnie uzasadniony interes",
  },
  {
    cel: "Reklamacje i dochodzenie roszczeń",
    podstawa: "art. 6 ust. 1 lit. f — prawnie uzasadniony interes",
  },
  {
    cel: "Analiza obrazu z kamer w oborze",
    podstawa:
      "art. 6 ust. 1 lit. b wobec Właściciela; dane innych osób w kadrze — w imieniu Właściciela (art. 28)",
  },
  { cel: "Wysyłka nowości o Zagrodzie", podstawa: "art. 6 ust. 1 lit. a — zgoda" },
]

function S({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <LegalSection id={TOC[i].id} n={i + 1} title={TOC[i].title}>
      {children}
    </LegalSection>
  )
}

export default function PrivacyPage() {
  return (
    <LegalDocument
      doc="privacy"
      title="Polityka prywatności"
      lead="Jakie dane zbieramy, po co, komu je przekazujemy i jakie masz prawa."
      version="1.0"
      toc={TOC}
      summary={{
        note: "Streszczenie nie zastępuje polityki.",
        items: [
          "Zbieramy tylko dane potrzebne do prowadzenia konta, wysyłania alertów i rozliczeń.",
          "Obraz z kamer analizujemy w oborze. Do chmury trafiają tylko krótkie nagrania z alertów.",
          "Nie sprzedajemy danych. Dostawcom usług przekazujemy tylko to, co niezbędne.",
          "W każdej chwili pobierzesz swoje dane, poprawisz je albo usuniesz konto.",
        ],
      }}
    >
      <S i={0}>
        <Ol>
          <li>
            Administratorem Twoich danych osobowych jest <Ph>[NAZWA SPÓŁKI]</Ph> sp. z o.o. z
            siedzibą w <Ph>[MIEJSCOWOŚĆ]</Ph>, <Ph>[ADRES]</Ph>, KRS <Ph>[KRS]</Ph>, NIP{" "}
            <Ph>[NIP]</Ph>.
          </li>
          <li>
            W sprawach danych osobowych napisz na <Ph>[E-MAIL DO SPRAW DANYCH]</Ph>.{" "}
            <Ph>[Jeśli wyznaczono inspektora ochrony danych: jego imię, nazwisko i e-mail.]</Ph>
          </li>
        </Ol>
      </S>

      <S i={1}>
        <Ul>
          <li>
            <B>Dane konta:</B> imię, nazwisko, adres e-mail, numer telefonu, identyfikator Apple lub
            Google, jeśli logujesz się przez te usługi. Hasło przechowujemy wyłącznie jako skrót
            kryptograficzny.
          </li>
          <li>
            <B>Dane gospodarstwa:</B> nazwa, adres, numer siedziby stada, osoby z dostępem i ich
            role.
          </li>
          <li>
            <B>Dane o stadzie:</B> numery kolczyków, zdarzenia rozrodu, leczenia i karencji. Same w
            sobie nie są danymi osobowymi, ale łączą się z Twoim kontem.
          </li>
          <li>
            <B>Obraz z kamer w oborze:</B> może obejmować wizerunek osób, które tam przebywają, np.
            pracowników lub domowników.
          </li>
          <li>
            <B>Dane techniczne:</B> adres IP, typ urządzenia i przeglądarki, logi bezpieczeństwa,
            identyfikatory powiadomień push.
          </li>
          <li>
            <B>Dane rozliczeniowe:</B> dane do faktury i historia płatności.
          </li>
        </Ul>
      </S>

      <S i={2}>
        <table className="w-full table-fixed border-separate border-spacing-0 overflow-hidden rounded-[20px] border border-z-line bg-z-surface text-[15px] leading-[22px]">
          <caption className="sr-only">Cele i podstawy prawne przetwarzania</caption>
          <colgroup>
            <col className="w-[56%]" />
            <col />
          </colgroup>
          <thead className="bg-z-surface-2 text-left font-semibold text-z-ink">
            <tr>
              <th scope="col" className="border-b border-z-line px-4 py-3 font-semibold">
                Cel
              </th>
              <th scope="col" className="border-b border-l border-z-line px-4 py-3 font-semibold">
                Podstawa (RODO)
              </th>
            </tr>
          </thead>
          <tbody className="align-top">
            {BASIS.map((r, i) => (
              <tr key={r.cel}>
                <td className={rowCell(i, "text-z-ink")}>{r.cel}</td>
                <td className={rowCell(i, "border-l border-z-line")}>{r.podstawa}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </S>

      <S i={3}>
        <Ol>
          <li>
            Kamery kieruje się na miejsca, w których przebywają zwierzęta, np. kojec porodowy lub
            korytarz paszowy.
          </li>
          <li>
            Obraz jest analizowany na serwerze w oborze. Do chmury trafiają tylko krótkie nagrania
            związane z Alertami. Przechowujemy je przez <Ph>[LICZBA]</Ph> dni.
          </li>
          <li>
            Właściciel Gospodarstwa informuje osoby pracujące w oborze o monitoringu, np. tabliczką
            przy wejściu. Wobec tych osób to Właściciel jest administratorem danych, a usługodawca
            przetwarza je w jego imieniu na podstawie umowy powierzenia (art. 28 RODO).
          </li>
        </Ol>
      </S>

      <S i={4}>
        <p>
          Dane przekazujemy tylko dostawcom, którzy pomagają nam świadczyć usługę i przetwarzają je
          na nasze polecenie:
        </p>
        <Ul>
          <li>
            hosting i infrastruktura chmurowa: <Ph>[DOSTAWCA, KRAJ]</Ph>,
          </li>
          <li>
            wysyłka SMS-ów i e-maili: <Ph>[DOSTAWCA]</Ph>,
          </li>
          <li>powiadomienia push: Apple i Google,</li>
          <li>
            płatności: <Ph>[OPERATOR PŁATNOŚCI]</Ph>,
          </li>
          <li>
            aktualizacje oprogramowania Urządzeń: <Ph>[DOSTAWCA]</Ph>.
          </li>
        </Ul>
        <p>
          Jeśli Subskrypcję opłaca spółdzielnia mleczarska, otrzymuje ona dane potrzebne do
          rozliczenia. Dane gospodarstwa widzą też osoby, którym Właściciel dał dostęp. Nie
          sprzedajemy danych osobowych.
        </p>
      </S>

      <S i={5}>
        <p>
          Dane przechowujemy na serwerach w Europejskim Obszarze Gospodarczym. Jeśli dostawca
          przetwarza dane poza EOG, stosujemy standardowe klauzule umowne zatwierdzone przez Komisję
          Europejską albo opieramy się na decyzji stwierdzającej odpowiedni stopień ochrony.
        </p>
      </S>

      <S i={6}>
        <Ul>
          <li>
            dane konta — przez czas korzystania z Aplikacji, a po usunięciu Konta przez{" "}
            <Ph>[LICZBA]</Ph> dni w kopiach zapasowych,
          </li>
          <li>
            nagrania z Alertów — <Ph>[LICZBA]</Ph> dni,
          </li>
          <li>dokumenty księgowe — przez okres wymagany przepisami podatkowymi, zwykle 5 lat,</li>
          <li>
            logi bezpieczeństwa — <Ph>[LICZBA]</Ph> dni,
          </li>
          <li>dane do wysyłki nowości — do wycofania zgody.</li>
        </Ul>
      </S>

      <S i={7}>
        <p>
          Masz prawo do dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia
          przetwarzania i przeniesienia, a także do sprzeciwu wobec przetwarzania opartego na
          prawnie uzasadnionym interesie. Zgodę możesz wycofać w każdej chwili; nie wpływa to na
          zgodność z prawem przetwarzania przed jej wycofaniem.
        </p>
        <p>
          Większość spraw załatwisz sam w Aplikacji: Konto → Dane i prywatność. Pozostałe zgłoś na{" "}
          <Ph>[E-MAIL DO SPRAW DANYCH]</Ph>. Odpowiadamy w ciągu miesiąca.
        </p>
        <p>
          Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193
          Warszawa).
        </p>
      </S>

      <S i={8}>
        <p>
          Aplikacja w przeglądarce używa tylko niezbędnych plików cookies: do utrzymania sesji po
          zalogowaniu, ochrony przed atakami oraz zapamiętania motywu i języka. Nie używamy cookies
          reklamowych. Jeśli dodamy narzędzia analityczne, najpierw zapytamy Cię o zgodę.
        </p>
      </S>

      <S i={9}>
        <p>
          Połączenia z Aplikacją są szyfrowane. Serwery w oborach łączą się z chmurą przez wzajemne
          uwierzytelnianie certyfikatami. Dostęp naszych pracowników do danych ograniczamy do tego,
          co niezbędne do świadczenia usługi i pomocy technicznej.
        </p>
      </S>

      <S i={10}>
        <p>
          O istotnych zmianach informujemy e-mailem i w Aplikacji. Aktualna wersja jest zawsze
          dostępna w Aplikacji i na stronie zagroda.io.
        </p>
      </S>
    </LegalDocument>
  )
}

function rowCell(i: number, extra: string) {
  return `px-4 py-3 ${i > 0 ? "border-t border-z-line" : ""} ${extra}`
}

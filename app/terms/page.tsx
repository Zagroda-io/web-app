import type { Metadata } from "next"

import { B, LegalDocument, LegalSection, Ol, Ph, Ul } from "@/components/legal/legal-document"

export const metadata: Metadata = {
  title: "Regulamin — Zagroda",
  description: "Zasady korzystania z aplikacji Zagroda w przeglądarce, na telefonie i na tablecie.",
}

const TOC = [
  { id: "r1", title: "Postanowienia ogólne" },
  { id: "r2", title: "Definicje" },
  { id: "r3", title: "Zakres usług" },
  { id: "r4", title: "Wymagania techniczne" },
  { id: "r5", title: "Konto" },
  { id: "r6", title: "Subskrypcja i płatności" },
  { id: "r7", title: "Alerty i odpowiedzialność" },
  { id: "r8", title: "Dane gospodarstwa" },
  { id: "r9", title: "Reklamacje" },
  { id: "r10", title: "Rozwiązanie umowy" },
  { id: "r11", title: "Postanowienia końcowe" },
]

function S({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <LegalSection id={TOC[i].id} n={i + 1} title={TOC[i].title}>
      {children}
    </LegalSection>
  )
}

export default function TermsPage() {
  return (
    <LegalDocument
      doc="terms"
      title="Regulamin"
      lead="Zasady korzystania z aplikacji Zagroda w przeglądarce, na telefonie i na tablecie."
      version="1.0"
      toc={TOC}
      summary={{
        note: "Streszczenie nie zastępuje regulaminu.",
        items: [
          "Konto zakładasz bezpłatnie. Monitoring gospodarstwa działa w ramach płatnej subskrypcji.",
          "Alerty pomagają reagować szybciej, ale nie zastępują opieki nad zwierzętami ani lekarza weterynarii.",
          "Dane Twojego gospodarstwa należą do Ciebie. Możesz je pobrać i w każdej chwili usunąć konto.",
          "Na reklamację odpowiadamy w ciągu 14 dni.",
        ],
      }}
    >
      <S i={0}>
        <Ol>
          <li>
            Regulamin określa zasady korzystania z aplikacji Zagroda w przeglądarce (app.zagroda.io)
            oraz w aplikacji mobilnej na iOS i Android.
          </li>
          <li>
            Usługodawcą jest <Ph>[NAZWA SPÓŁKI]</Ph> sp. z o.o. z siedzibą w <Ph>[MIEJSCOWOŚĆ]</Ph>,{" "}
            <Ph>[ADRES]</Ph>, wpisana do rejestru przedsiębiorców KRS pod numerem <Ph>[KRS]</Ph>, NIP{" "}
            <Ph>[NIP]</Ph>, REGON <Ph>[REGON]</Ph>, kapitał zakładowy <Ph>[KWOTA]</Ph> zł.
          </li>
          <li>
            Z usługodawcą skontaktujesz się e-mailem pod adresem <Ph>[E-MAIL KONTAKTOWY]</Ph> lub
            telefonicznie pod numerem <Ph>[TELEFON]</Ph>.
          </li>
          <li>
            Regulamin jest regulaminem, o którym mowa w art. 8 ustawy z dnia 18 lipca 2002 r. o
            świadczeniu usług drogą elektroniczną.
          </li>
        </Ol>
      </S>

      <S i={1}>
        <Ul>
          <li>
            <B>Aplikacja</B> — aplikacja Zagroda dostępna w przeglądarce, na telefonie i na tablecie.
          </li>
          <li>
            <B>Konto</B> — indywidualny dostęp Użytkownika do Aplikacji, chroniony hasłem albo
            logowaniem przez Apple, Google lub kod SMS.
          </li>
          <li>
            <B>Gospodarstwo</B> — gospodarstwo rolne dodane w Aplikacji wraz ze stadem, Urządzeniami i
            osobami, które mają do niego dostęp.
          </li>
          <li>
            <B>Właściciel</B> — Użytkownik, który dodał Gospodarstwo i decyduje o dostępie innych osób.
          </li>
          <li>
            <B>Urządzenia</B> — obroże z czujnikami, kamery i serwer zainstalowane w oborze.
          </li>
          <li>
            <B>Alert</B> — powiadomienie o zdarzeniu wykrytym przez Aplikację, np. rui,
            przedłużającym się porodzie lub kulawiźnie.
          </li>
          <li>
            <B>Subskrypcja</B> — płatny dostęp Gospodarstwa do monitoringu na warunkach z cennika lub
            umowy.
          </li>
        </Ul>
      </S>

      <S i={2}>
        <Ol>
          <li>
            W Aplikacji usługodawca udostępnia: prowadzenie Konta, ewidencję stada i zdarzeń (ruja,
            inseminacja, wycielenie, leczenie i karencja), podgląd danych z Urządzeń, Alerty w
            aplikacji, przez powiadomienia push, SMS i e-mail oraz zapraszanie innych osób do
            Gospodarstwa.
          </li>
          <li>
            Prowadzenie Konta i ewidencji stada jest bezpłatne. Monitoring z użyciem Urządzeń wymaga
            aktywnej Subskrypcji.
          </li>
          <li>
            Zasady dostarczenia, montażu i własności Urządzeń określa umowa zawarta z Gospodarstwem.
          </li>
        </Ol>
      </S>

      <S i={3}>
        <Ol>
          <li>
            Do korzystania z Aplikacji potrzebujesz dostępu do internetu oraz aktualnej przeglądarki
            (Chrome, Safari, Firefox lub Edge) albo telefonu z systemem iOS <Ph>[WERSJA]</Ph> lub
            Android <Ph>[WERSJA]</Ph> lub nowszym.
          </li>
          <li>
            Aktywacja obroży przez przyłożenie telefonu wymaga modułu NFC. Bez NFC obrożę aktywujesz
            na tablecie lub w przeglądarce, wpisując jej token z etykiety.
          </li>
          <li>
            Urządzenia w oborze potrzebują zasilania i połączenia z internetem. Gdy połączenie
            zniknie, serwer w oborze przechowuje dane i wysyła je po jego powrocie.
          </li>
        </Ol>
      </S>

      <S i={4}>
        <Ol>
          <li>
            Konto może założyć osoba pełnoletnia, podając imię, nazwisko, adres e-mail i hasło albo
            logując się przez Apple lub Google.
          </li>
          <li>Konto aktywuje się po kliknięciu linku wysłanego na podany adres e-mail.</li>
          <li>
            Dbaj o poufność hasła i kodów SMS. Jeśli podejrzewasz, że ktoś zna Twoje dane logowania,
            zmień hasło i daj nam znać.
          </li>
          <li>
            Właściciel decyduje, kto ma dostęp do Gospodarstwa i z jaką rolą, oraz może ten dostęp w
            każdej chwili odebrać.
          </li>
          <li>
            Konto możesz usunąć w każdej chwili w ustawieniach Aplikacji. Jeśli jesteś Właścicielem,
            przed usunięciem Konta przekaż Gospodarstwo innej osobie albo je usuń.
          </li>
        </Ol>
      </S>

      <S i={5}>
        <Ol>
          <li>
            Cena, okres rozliczeniowy i sposób płatności Subskrypcji wynikają z{" "}
            <Ph>[CENNIK — LINK]</Ph> albo z umowy z Gospodarstwem.
          </li>
          <li>Faktury udostępniamy w Aplikacji i wysyłamy e-mailem.</li>
          <li>
            Subskrypcję może opłacać spółdzielnia mleczarska, z którą usługodawca ma umowę.
            Gospodarstwo widzi to w ustawieniach Subskrypcji.
          </li>
          <li>
            Przy zaległości dłuższej niż <Ph>[LICZBA]</Ph> dni usługodawca może, po wcześniejszym
            powiadomieniu, ograniczyć monitoring. Dane Gospodarstwa nie są wtedy usuwane.
          </li>
        </Ol>
      </S>

      <S i={6}>
        <Ol>
          <li>
            Alerty powstają na podstawie analizy obrazu z kamer i danych z obroży. Mogą się zdarzyć
            alerty niepotrzebne oraz zdarzenia, których Aplikacja nie wykryje.
          </li>
          <li>
            Aplikacja wspiera, ale nie zastępuje nadzoru nad zwierzętami, obowiązków hodowcy ani
            porady lekarza weterynarii.
          </li>
          <li>
            Usługodawca nie odpowiada za brak Alertu spowodowany brakiem zasilania lub internetu w
            gospodarstwie, wyłączeniem powiadomień w telefonie albo montażem Urządzeń wykonanym bez
            jego udziału.
          </li>
          <li>
            O planowanych przerwach technicznych informujemy w Aplikacji z wyprzedzeniem i w miarę
            możliwości planujemy je poza nocą.
          </li>
        </Ol>
      </S>

      <S i={7}>
        <Ol>
          <li>
            Dane wprowadzone do Aplikacji i zebrane przez Urządzenia w Gospodarstwie należą do
            Gospodarstwa. Usługodawca korzysta z nich, żeby świadczyć usługę.
          </li>
          <li>
            Obraz z kamer jest analizowany na serwerze w oborze. Do chmury trafiają dane z obroży,
            wyniki analizy oraz krótkie nagrania związane z Alertami.
          </li>
          <li>
            Do ulepszania rozpoznawania zachowań usługodawca stosuje uczenie federacyjne: model uczy
            się na serwerze w oborze, a do usługodawcy trafiają tylko jego parametry, bez nagrań.
            Właściciel może to wyłączyć w ustawieniach Gospodarstwa.
          </li>
          <li>Właściciel może w każdej chwili pobrać dane Gospodarstwa w pliku CSV.</li>
          <li>
            Po zakończeniu umowy dane przechowujemy przez <Ph>[LICZBA]</Ph> dni, a potem je usuwamy,
            chyba że przepisy wymagają dłuższego przechowywania, np. dokumentacji leczenia zwierząt.
          </li>
        </Ol>
      </S>

      <S i={8}>
        <Ol>
          <li>
            Reklamację złożysz e-mailem na adres <Ph>[E-MAIL KONTAKTOWY]</Ph> albo w Aplikacji: Konto
            → Pomoc.
          </li>
          <li>Opisz w niej problem i podaj adres e-mail przypisany do Konta.</li>
          <li>
            Odpowiadamy w ciągu 14 dni od otrzymania reklamacji, na adres e-mail przypisany do Konta.
          </li>
        </Ol>
      </S>

      <S i={9}>
        <Ol>
          <li>
            Umowę o prowadzenie Konta zawieramy na czas nieokreślony. Możesz ją rozwiązać w każdej
            chwili, usuwając Konto.
          </li>
          <li>
            Usługodawca może rozwiązać umowę z 30-dniowym wypowiedzeniem, a ze skutkiem
            natychmiastowym, gdy Użytkownik rażąco narusza Regulamin, np. udostępnia Konto osobom
            nieuprawnionym albo ingeruje w działanie Urządzeń.
          </li>
          <li>Zasady wypowiedzenia Subskrypcji określa umowa z Gospodarstwem.</li>
        </Ol>
      </S>

      <S i={10}>
        <Ol>
          <li>
            O zmianach Regulaminu informujemy e-mailem i w Aplikacji co najmniej 14 dni przed ich
            wejściem w życie.
          </li>
          <li>
            W sprawach, których Regulamin nie reguluje, stosuje się prawo polskie, w szczególności
            Kodeks cywilny i ustawę o świadczeniu usług drogą elektroniczną.
          </li>
          <li>
            Regulamin obowiązuje od <Ph>[DATA]</Ph>.
          </li>
        </Ol>
      </S>
    </LegalDocument>
  )
}

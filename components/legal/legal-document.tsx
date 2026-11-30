"use client"

import Link from "next/link"
import * as React from "react"
import { ArrowLeft, Check, Mail, Printer } from "lucide-react"

import { ZagrodaLogo } from "@/components/brand/zagroda-logo"
import { zButtonClass } from "@/components/auth/auth-ui"
import { cn } from "@/lib/utils"

/**
 * Strony dokumentów (W3 Regulamin, W4 Polityka prywatności) z designu
 * „Zagroda — aplikacja mobilna”: pasek z logo, zakładki dokumentów, nagłówek z wersją,
 * spis treści przyklejony z lewej i treść w paragrafach. Poniżej 900 px spis znika.
 */

export type LegalDoc = "terms" | "privacy"

export type TocItem = { id: string; title: string }

const DOCS: { key: LegalDoc; href: string; label: string }[] = [
  { key: "terms", href: "/terms", label: "Regulamin" },
  { key: "privacy", href: "/privacy", label: "Polityka prywatności" },
]

const smallBtn = "min-h-11 px-4 text-[15px]"

export function LegalDocument({
  doc,
  title,
  lead,
  version,
  toc,
  summary,
  children,
}: {
  doc: LegalDoc
  title: string
  lead: string
  version: string
  toc: TocItem[]
  /** Treść karty „W skrócie”. */
  summary: { note: string; items: React.ReactNode[] }
  children: React.ReactNode
}) {
  const active = useActiveSection(toc.map((t) => t.id))

  return (
    <div className="min-h-svh bg-z-bg font-sans text-[15px] leading-[22px] text-z-ink antialiased">
      <header className="border-b border-z-line bg-z-surface print:hidden">
        <div className="mx-auto flex min-h-[68px] max-w-[1200px] items-center gap-3 px-4 min-[900px]:px-8">
          <Link href="/login" aria-label="Zagroda — logowanie" className="rounded-xl">
            <ZagrodaLogo size="sm" />
          </Link>
          <div className="ml-auto flex gap-2">
            <Link href="/login" className={cn(zButtonClass({ variant: "light" }), smallBtn)}>
              Zaloguj się
            </Link>
            <Link href="/register" className={cn(zButtonClass({ variant: "dark" }), smallBtn)}>
              Załóż konto
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1200px] px-4 pt-9 min-[900px]:px-8">
        <span className="text-[11px] leading-[14px] font-semibold tracking-[.08em] text-z-ink-3 uppercase print:hidden">
          Dokumenty
        </span>
        <nav aria-label="Dokumenty" className="mt-2 flex gap-0.5 border-b border-z-line print:hidden">
          {DOCS.map((d) => (
            <Link
              key={d.key}
              href={d.href}
              aria-current={d.key === doc ? "page" : undefined}
              className={cn(
                "-mb-px flex h-12 items-center border-b-2 px-3 text-[15px] font-semibold whitespace-nowrap transition-colors",
                d.key === doc
                  ? "border-z-accent text-z-ink"
                  : "border-transparent text-z-ink-3 hover:text-z-ink"
              )}
            >
              {d.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-wrap items-end justify-between gap-5 pt-7 pb-9">
          <div className="flex min-w-0 flex-col gap-2.5">
            <h1 className="text-[40px] leading-[46px] font-bold tracking-[-0.03em]">{title}</h1>
            <p className="max-w-[640px] text-[17px] leading-6 text-z-ink-2">{lead}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Chip>Wersja {version}</Chip>
              <Chip>
                Obowiązuje od <Ph>[DATA]</Ph>
              </Chip>
            </div>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className={cn(zButtonClass({ variant: "light" }), smallBtn, "print:hidden")}
          >
            <Printer className="size-[18px]" aria-hidden />
            Drukuj lub zapisz PDF
          </button>
        </div>

        <div className="grid grid-cols-1 items-start pb-[72px] min-[900px]:grid-cols-[240px_minmax(0,1fr)] min-[900px]:gap-14">
          <nav
            aria-label="Spis treści"
            className="sticky top-6 hidden flex-col gap-2 min-[900px]:flex print:hidden"
          >
            <span className="px-2.5 text-[11px] leading-[14px] font-semibold tracking-[.08em] text-z-ink-3 uppercase">
              Spis treści
            </span>
            <ol className="flex flex-col gap-0.5">
              {toc.map((t, i) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    aria-current={active === t.id ? "location" : undefined}
                    className={cn(
                      "flex min-h-9 items-baseline gap-2.5 rounded-[10px] px-2.5 py-2 text-sm leading-5 transition-colors",
                      active === t.id
                        ? "bg-z-green-50 font-semibold text-z-ink"
                        : "font-medium text-z-ink-2 hover:bg-z-bg-sunken"
                    )}
                  >
                    <span className="w-[30px] flex-none text-z-ink-3 tabular-nums">§ {i + 1}</span>
                    <span>{t.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="flex max-w-[760px] min-w-0 flex-col text-base leading-[26px] text-z-ink-2">
            <aside
              aria-label={`${title} w skrócie`}
              className="flex flex-col gap-3 rounded-[20px] border border-z-green-200 bg-z-green-50 px-6 py-[22px]"
            >
              <span className="flex flex-wrap items-baseline justify-between gap-3">
                <b className="text-[17px] font-semibold text-z-ink">W skrócie</b>
                <span className="text-[13.5px] leading-[19px] text-z-ink-3">{summary.note}</span>
              </span>
              <ul className="flex flex-col gap-2.5">
                {summary.items.map((item, i) => (
                  <li key={i} className="flex gap-2.5">
                    <Check className="mt-1 size-[18px] flex-none text-z-accent" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>

            {children}

            <div className="mt-10 flex flex-wrap items-center gap-3.5 rounded-[20px] border border-z-line bg-z-surface px-5 py-[18px] print:hidden">
              <span className="inline-flex size-11 flex-none items-center justify-center rounded-[14px] bg-z-blue-bg text-z-blue-ink">
                <Mail className="size-[22px]" aria-hidden />
              </span>
              <span className="flex flex-[1_1_260px] flex-col">
                <b className="text-base font-semibold text-z-ink">Masz pytania o ten dokument?</b>
                <span className="text-[13.5px] leading-[19px] text-z-ink-3">
                  Napisz na <Ph>[E-MAIL KONTAKTOWY]</Ph>. Odpowiadamy w dni robocze.
                </span>
              </span>
              <Link href="/register" className={cn(zButtonClass({ variant: "light" }), smallBtn)}>
                <ArrowLeft className="size-[18px]" aria-hidden />
                Wróć do rejestracji
              </Link>
            </div>
          </article>
        </div>
      </div>

      <footer className="border-t border-z-line bg-z-surface-2 print:hidden">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-4 py-5 text-[13.5px] leading-[19px] text-z-ink-3 min-[900px]:px-8">
          <span>
            © {new Date().getFullYear()} <Ph>[NAZWA SPÓŁKI]</Ph> sp. z o.o.
          </span>
          <nav aria-label="Dokumenty" className="flex flex-wrap gap-5">
            {DOCS.map((d) => (
              <Link key={d.key} href={d.href} className="flex min-h-8 items-center hover:text-z-ink">
                {d.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  )
}

/** Paragraf dokumentu: kreska nad nagłówkiem, kotwica dla spisu treści. */
export function LegalSection({
  id,
  n,
  title,
  children,
}: {
  id: string
  n: number
  title: string
  children: React.ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="mt-8 flex scroll-mt-6 flex-col gap-3 border-t border-z-line pt-8"
    >
      <h2 id={`${id}-h`} className="text-[22px] leading-[30px] font-bold tracking-[-0.01em] text-z-ink">
        § {n}. {title}
      </h2>
      {children}
    </section>
  )
}

/** Lista numerowana ustępów. */
export function Ol({ children }: { children: React.ReactNode }) {
  return (
    <ol className="flex list-outside list-decimal flex-col gap-2.5 pl-6 [&>li]:pl-1">{children}</ol>
  )
}

/** Lista punktowana. */
export function Ul({ children }: { children: React.ReactNode }) {
  return (
    <ul className="flex list-outside list-disc flex-col gap-2 pl-[22px] [&>li]:pl-0.5">{children}</ul>
  )
}

/** Pogrubiony termin. */
export function B({ children }: { children: React.ReactNode }) {
  return <b className="font-semibold text-z-ink">{children}</b>
}

/** Miejsce do uzupełnienia (dane spółki, daty, liczby) — wyróżnione jak w designie. */
export function Ph({ children }: { children: React.ReactNode }) {
  return (
    <mark className="rounded-[4px] bg-z-amber-bg px-1 font-semibold text-z-amber-ink">{children}</mark>
  )
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-[26px] flex-none items-center gap-1.5 rounded-full border border-z-line bg-z-surface px-2.5 text-[12.5px] leading-none font-semibold whitespace-nowrap text-z-ink-2">
      {children}
    </span>
  )
}

/** Paragraf, którego nagłówek ostatni minął górną krawędź okna. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = React.useState(ids[0])
  const key = ids.join(",")

  React.useEffect(() => {
    const list = key.split(",")
    const update = () => {
      let current = list[0]
      for (const id of list) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) current = id
      }
      // Na samym dole strony ostatnie krótkie paragrafy nie dojdą do góry okna.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = list[list.length - 1]
      }
      setActive(current)
    }
    // Kilkanaście nagłówków — liczenie przy każdym zdarzeniu jest tanie, bez rAF.
    update()
    // Przeglądarka przewija do #kotwicy już po hydracji.
    const late = window.setTimeout(update, 100)
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    window.addEventListener("hashchange", update)
    return () => {
      window.clearTimeout(late)
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
      window.removeEventListener("hashchange", update)
    }
  }, [key])

  return active
}

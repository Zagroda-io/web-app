import { AxiosError, AxiosHeaders } from "axios"
import { describe, expect, it } from "vitest"

import { registerErrorMessage } from "./auth-errors"

/** Błąd axiosa z odpowiedzią serwera (status i treść problem+json). */
function httpError(status: number, data?: unknown) {
  const config = { headers: new AxiosHeaders() }
  return new AxiosError("Request failed", undefined, config, undefined, {
    status,
    statusText: "",
    headers: {},
    config,
    data,
  })
}

const FALLBACK =
  "Nie udało się założyć konta. Jeśli masz już konto na ten adres e-mail, zaloguj się."

describe("registerErrorMessage", () => {
  it("pokazuje powód z core-api przy zajętym adresie (409)", () => {
    const detail =
      "Konto z tym adresem e-mail czeka na potwierdzenie. Kliknij link z wiadomości od nas albo wyślij go ponownie."
    expect(registerErrorMessage(httpError(409, { detail }))).toBe(detail)
  })

  it("pokazuje powód z core-api przy błędzie walidacji (400)", () => {
    const detail = "Ten numer telefonu jest już przypisany do innego konta."
    expect(registerErrorMessage(httpError(400, { detail }))).toBe(detail)
  })

  it("bez opisu z serwera zostaje ogólny komunikat", () => {
    expect(registerErrorMessage(httpError(409))).toBe(FALLBACK)
    expect(registerErrorMessage(httpError(409, { detail: "  " }))).toBe(
      FALLBACK
    )
  })

  it("nie pokazuje opisu błędu serwera (500)", () => {
    expect(
      registerErrorMessage(httpError(500, { detail: "NullPointerException" }))
    ).toBe(FALLBACK)
  })

  it("brak odpowiedzi to problem z siecią", () => {
    expect(registerErrorMessage(new AxiosError("Network Error"))).toBe(
      "Nie możemy połączyć się z serwerem. Sprawdź internet i spróbuj ponownie."
    )
  })
})

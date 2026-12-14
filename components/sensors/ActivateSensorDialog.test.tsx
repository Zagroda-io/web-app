import { beforeEach, describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen, waitFor } from "@testing-library/react"

const lookupSensor = vi.fn()
const activateSensor = vi.fn()
const success = vi.fn()

vi.mock("@/lib/api/sensors", () => ({
  lookupSensor: (...args: unknown[]) => lookupSensor(...args),
  activateSensor: (...args: unknown[]) => activateSensor(...args),
}))
vi.mock("sonner", () => ({
  toast: { success: (...args: unknown[]) => success(...args), error: vi.fn() },
}))
vi.mock("./CowSelect", () => ({
  CowSelect: ({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) => (
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">Wybierz krowę</option>
      <option value="cow-1">Mućka</option>
    </select>
  ),
}))

import { AxiosError, AxiosHeaders } from "axios"
import { ActivateSensorDialog } from "./ActivateSensorDialog"

const IN_STOCK = {
  id: "s-1",
  devEui: "0080e115061bf535",
  model: "ZG-COLLAR-v2",
  status: "IN_STOCK",
  boxState: null,
  assignedAnimal: null,
}

function axiosError(status: number, detail: string) {
  return new AxiosError("Error", "ERR_BAD_REQUEST", undefined, undefined, {
    status,
    statusText: "",
    headers: {},
    config: { headers: new AxiosHeaders() },
    data: { detail },
  })
}

function checkCode(token: string) {
  fireEvent.change(screen.getByLabelText("Kod czujnika"), { target: { value: token } })
  fireEvent.click(screen.getByRole("button", { name: "Sprawdź" }))
}

describe("ActivateSensorDialog", () => {
  beforeEach(() => {
    lookupSensor.mockReset()
    activateSensor.mockReset()
    success.mockReset()
    vi.spyOn(console, "error").mockImplementation(() => {})
  })

  it("nie pozwala sprawdzić pustego kodu", () => {
    render(<ActivateSensorDialog open onOpenChange={vi.fn()} onActivated={vi.fn()} />)

    const submit = screen.getByRole("button", { name: "Sprawdź" })
    expect(submit).toBeDisabled()
    fireEvent.change(screen.getByLabelText("Kod czujnika"), { target: { value: "   " } })
    expect(submit).toBeDisabled()
  })

  it("po wyjściu z pola grupuje kod jak na etykiecie", () => {
    render(<ActivateSensorDialog open onOpenChange={vi.fn()} onActivated={vi.fn()} />)

    const input = screen.getByLabelText("Kod czujnika")
    fireEvent.change(input, { target: { value: "k7m2q9xrt4pwh3nb" } })
    fireEvent.blur(input)

    expect(input).toHaveValue("K7M2-Q9XR-T4PW-H3NB")
  })

  /** Bez krowy czujnika nie da się aktywować — „Aktywuj” czeka na wybór. */
  it("sprawdza kod, wymaga krowy i aktywuje czujnik z przypisaniem", async () => {
    lookupSensor.mockResolvedValue(IN_STOCK)
    const activated = {
      ...IN_STOCK,
      status: "ACTIVE",
      boxState: "PENDING",
      assignedAnimal: { id: "cow-1", name: "Mućka", earTagNumber: null },
    }
    activateSensor.mockResolvedValue(activated)
    const onActivated = vi.fn()
    const onOpenChange = vi.fn()

    render(<ActivateSensorDialog open onOpenChange={onOpenChange} onActivated={onActivated} />)
    checkCode("K7M2-Q9XR-T4PW-H3NB")

    expect(await screen.findByText("00:80:E1:15:06:1B:F5:35")).toBeInTheDocument()
    expect(lookupSensor).toHaveBeenCalledWith("K7M2-Q9XR-T4PW-H3NB")
    const activate = screen.getByRole("button", { name: "Aktywuj" })
    expect(activate).toBeDisabled()
    expect(activateSensor).not.toHaveBeenCalled()

    fireEvent.change(screen.getByLabelText("Krowa"), { target: { value: "cow-1" } })
    expect(activate).toBeEnabled()
    fireEvent.click(activate)

    await waitFor(() => expect(onActivated).toHaveBeenCalledWith(activated))
    expect(activateSensor).toHaveBeenCalledWith("K7M2-Q9XR-T4PW-H3NB", "cow-1", "CODE")
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(success).toHaveBeenCalledWith(
      "Czujnik 00:80:E1:15:06:1B:F5:35 jest na krowie Mućka.",
      expect.objectContaining({ description: expect.stringContaining("Zagroda Box") })
    )
  })

  it("czujnik, który krowa już nosi, pokazuje bez aktywacji", async () => {
    lookupSensor.mockResolvedValue({
      ...IN_STOCK,
      status: "ACTIVE",
      assignedAnimal: { id: "cow-2", name: "Krasula", earTagNumber: null },
    })

    render(<ActivateSensorDialog open onOpenChange={vi.fn()} onActivated={vi.fn()} />)
    checkCode("K7M2-Q9XR-T4PW-H3NB")

    expect(await screen.findByText("Krasula")).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: "Aktywuj" })).not.toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Zamknij" })).toBeInTheDocument()
  })

  /** Hodowca musi zobaczyć, dlaczego się nie udało — np. czujnik aktywny w innym gospodarstwie. */
  it("pokazuje powód odmowy sprawdzenia i zostaje przy kodzie", async () => {
    lookupSensor.mockRejectedValue(
      axiosError(409, "Ten czujnik został już aktywowany w innym gospodarstwie.")
    )
    const onOpenChange = vi.fn()

    render(<ActivateSensorDialog open onOpenChange={onOpenChange} onActivated={vi.fn()} />)
    checkCode("K7M2-Q9XR-T4PW-H3NB")

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Ten czujnik został już aktywowany w innym gospodarstwie."
    )
    expect(onOpenChange).not.toHaveBeenCalledWith(false)
    expect(screen.getByRole("button", { name: "Sprawdź" })).toBeEnabled()
    expect(screen.queryByLabelText("Krowa")).not.toBeInTheDocument()
  })

  it("pokazuje powód odmowy aktywacji i pozwala wrócić do kodu", async () => {
    lookupSensor.mockResolvedValue(IN_STOCK)
    activateSensor.mockRejectedValue(axiosError(409, "Krowa Mućka ma już czujnik 0080e115061bf999."))

    render(<ActivateSensorDialog open onOpenChange={vi.fn()} onActivated={vi.fn()} />)
    checkCode("K7M2-Q9XR-T4PW-H3NB")
    fireEvent.change(await screen.findByLabelText("Krowa"), { target: { value: "cow-1" } })
    fireEvent.click(screen.getByRole("button", { name: "Aktywuj" }))

    expect(await screen.findByRole("alert")).toHaveTextContent("Krowa Mućka ma już czujnik")
    fireEvent.click(screen.getByRole("button", { name: "Zmień kod" }))
    expect(screen.getByLabelText("Kod czujnika")).toHaveValue("K7M2-Q9XR-T4PW-H3NB")
    expect(screen.queryByRole("alert")).not.toBeInTheDocument()
  })
})

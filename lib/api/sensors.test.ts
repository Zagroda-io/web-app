import { beforeEach, describe, expect, it, vi } from "vitest"

const get = vi.fn()
const post = vi.fn()
const patch = vi.fn()
const del = vi.fn()

vi.mock("@/lib/api-client", () => ({
  default: {
    get: (...args: unknown[]) => get(...args),
    post: (...args: unknown[]) => post(...args),
    patch: (...args: unknown[]) => patch(...args),
    delete: (...args: unknown[]) => del(...args),
  },
}))

import {
  activateSensor,
  lookupSensor,
  assignSensorToAnimal,
  getAssignableSensors,
  getFarmSensors,
  unassignSensorFromAnimal,
} from "./sensors"

describe("api/sensors", () => {
  beforeEach(() => {
    for (const fn of [get, post, patch, del]) fn.mockReset()
  })

  it("pobiera stronę puli bez pustych filtrów", async () => {
    get.mockResolvedValue({ data: { content: [], totalElements: 0 } })

    await getFarmSensors({ search: "", assignment: undefined, health: "ATTENTION", sort: "BATTERY", page: 1, size: 50 })

    expect(get).toHaveBeenCalledWith("/sensors", {
      params: { health: "ATTENTION", sort: "BATTERY", page: 1, size: 50 },
    })
  })

  it("bez parametrów pyta o domyślną stronę", async () => {
    get.mockResolvedValue({ data: { content: [] } })

    await getFarmSensors()

    expect(get).toHaveBeenCalledWith("/sensors", { params: {} })
  })

  it("pobiera czujniki do wyboru dla konkretnej krowy", async () => {
    get.mockResolvedValue({ data: [{ devEui: "0080e115061bf535" }] })

    const sensors = await getAssignableSensors("cow-1")

    expect(get).toHaveBeenCalledWith("/sensors/assignable", { params: { animalId: "cow-1" } })
    expect(sensors).toHaveLength(1)
  })

  it("dla nowej krowy nie wysyła animalId", async () => {
    get.mockResolvedValue({ data: [] })

    await getAssignableSensors()

    expect(get).toHaveBeenCalledWith("/sensors/assignable", { params: {} })
  })

  it("sprawdza czujnik tokenem w treści żądania", async () => {
    post.mockResolvedValue({ data: { devEui: "0080e115061bf535", status: "IN_STOCK" } })

    const sensor = await lookupSensor(" K7M2-Q9XR-T4PW-H3NB ")

    expect(post).toHaveBeenCalledWith("/sensors/lookup", { token: "K7M2-Q9XR-T4PW-H3NB" })
    expect(sensor.status).toBe("IN_STOCK")
  })

  it("aktywuje czujnik tokenem z etykiety z przypisaniem do krowy", async () => {
    post.mockResolvedValue({
      data: { devEui: "0080e115061bf535", status: "ACTIVE", boxState: "PENDING" },
    })

    const sensor = await activateSensor(" K7M2-Q9XR-T4PW-H3NB ", "cow-1")

    expect(post).toHaveBeenCalledWith("/sensors/activate", {
      token: "K7M2-Q9XR-T4PW-H3NB",
      channel: "CODE",
      animalId: "cow-1",
    })
    expect(sensor.boxState).toBe("PENDING")
  })

  it("przypisuje czujnik krowie", async () => {
    patch.mockResolvedValue({})

    await assignSensorToAnimal("cow-1", "0080e115061bf535")

    expect(patch).toHaveBeenCalledWith("/animals/cow-1/sensor", null, {
      params: { sensorId: "0080e115061bf535" },
    })
  })

  it("odłącza czujnik od krowy", async () => {
    del.mockResolvedValue({})

    await unassignSensorFromAnimal("cow-1")

    expect(del).toHaveBeenCalledWith("/animals/cow-1/sensor")
  })
})

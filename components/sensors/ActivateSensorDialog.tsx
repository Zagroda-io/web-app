"use client"

import { useState, type FormEvent } from "react"
import { AlertCircle, Loader2, QrCode } from "lucide-react"
import { toast } from "sonner"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { activateSensor, lookupSensor } from "@/lib/api/sensors"
import { apiErrorMessage } from "@/lib/api-error"
import type { FarmSensor } from "@/lib/types/sensor.types"
import { CowSelect } from "./CowSelect"
import { formatDevEui, formatSensorToken } from "./sensor-utils"

interface ActivateSensorDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Wywoływane z czujnikiem po aktywacji — rodzic dokłada go do puli. */
  onActivated: (sensor: FarmSensor) => void
}

/**
 * Aktywacja czujnika w gospodarstwie — ręczny odpowiednik skanu NFC / QR w aplikacji mobilnej.
 *
 * Dwa kroki: kod z etykiety jest najpierw sprawdzany w rejestrze, potem hodowca wybiera krowę.
 * Aktywacja i przypisanie to jedno wywołanie — czujnika nie da się aktywować bez krowy.
 */
export function ActivateSensorDialog({
  open,
  onOpenChange,
  onActivated,
}: ActivateSensorDialogProps) {
  const [token, setToken] = useState("")
  const [sensor, setSensor] = useState<FarmSensor | null>(null)
  const [animalId, setAnimalId] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const reset = () => {
    setToken("")
    setSensor(null)
    setAnimalId("")
    setError(null)
    setIsSubmitting(false)
  }

  const handleOpenChange = (next: boolean) => {
    if (!next) reset()
    onOpenChange(next)
  }

  const backToCode = () => {
    setSensor(null)
    setAnimalId("")
    setError(null)
  }

  const handleLookup = async () => {
    setIsSubmitting(true)
    setError(null)
    try {
      setSensor(await lookupSensor(token))
    } catch (err) {
      console.error("Nie udało się sprawdzić czujnika:", err)
      setError(apiErrorMessage(err, "Nie udało się sprawdzić czujnika. Spróbuj ponownie."))
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleActivate = async () => {
    setIsSubmitting(true)
    setError(null)
    try {
      const activated = await activateSensor(token, animalId, "CODE")
      const cow = activated.assignedAnimal?.name
      toast.success(
        cow
          ? `Czujnik ${formatDevEui(activated.devEui)} jest na krowie ${cow}.`
          : `Czujnik ${formatDevEui(activated.devEui)} jest w Twoim gospodarstwie.`,
        {
          description:
            activated.boxState === "PENDING"
              ? "Zagroda Box skonfiguruje go automatycznie — zwykle zajmuje to kilka minut."
              : undefined,
        }
      )
      onActivated(activated)
      handleOpenChange(false)
    } catch (err) {
      console.error("Nie udało się aktywować czujnika:", err)
      setError(apiErrorMessage(err, "Nie udało się aktywować czujnika. Spróbuj ponownie."))
      setIsSubmitting(false)
    }
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (sensor) handleActivate()
    else handleLookup()
  }

  /** Czujnik, który krowa już nosi — nie ma czego aktywować. */
  const wornBy = sensor?.status === "ACTIVE" ? sensor.assignedAnimal : null
  const canSubmit = sensor
    ? !wornBy && animalId !== "" && !isSubmitting
    : token.trim() !== "" && !isSubmitting

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit} className="space-y-4">
          <DialogHeader>
            <DialogTitle>Aktywuj czujnik</DialogTitle>
            <DialogDescription>
              {sensor
                ? "Wybierz krowę, która będzie nosić czujnik. Bez krowy czujnika nie da się aktywować."
                : "Przepisz kod z etykiety na czujniku. Sprawdzimy go, a potem przypiszesz czujnik do krowy."}
            </DialogDescription>
          </DialogHeader>

          {sensor ? (
            <>
              <div className="rounded-md border px-3 py-2">
                <div className="font-mono text-sm font-semibold">
                  {formatDevEui(sensor.devEui)}
                </div>
                <div className="text-xs text-muted-foreground">
                  {[sensor.model, formatSensorToken(token)].filter(Boolean).join(" · ")}
                </div>
              </div>

              {wornBy ? (
                <p className="text-sm">
                  Ten czujnik jest już w Twoim gospodarstwie i nosi go krowa{" "}
                  <span className="font-semibold">{wornBy.name}</span>.
                </p>
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="sensor-cow">Krowa</Label>
                  <CowSelect
                    id="sensor-cow"
                    value={animalId}
                    onChange={setAnimalId}
                    disabled={isSubmitting}
                  />
                </div>
              )}
            </>
          ) : (
            <>
              <div className="space-y-2">
                <Label htmlFor="sensor-token">Kod czujnika</Label>
                <Input
                  id="sensor-token"
                  placeholder="XXXX-XXXX-XXXX-XXXX"
                  autoComplete="off"
                  spellCheck={false}
                  maxLength={32}
                  className="font-mono uppercase"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  onBlur={() => setToken((current) => formatSensorToken(current))}
                />
              </div>

              <p className="flex items-start gap-2 text-xs text-muted-foreground">
                <QrCode className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                W aplikacji mobilnej wystarczy przyłożyć telefon do czujnika albo zeskanować kod QR.
              </p>
            </>
          )}

          {error && (
            <p
              role="alert"
              className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900/40 dark:bg-red-950/20 dark:text-red-400"
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {error}
            </p>
          )}

          <DialogFooter>
            {sensor ? (
              <Button type="button" variant="outline" onClick={backToCode} disabled={isSubmitting}>
                Zmień kod
              </Button>
            ) : (
              <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
                Anuluj
              </Button>
            )}
            {wornBy ? (
              <Button type="button" onClick={() => handleOpenChange(false)}>
                Zamknij
              </Button>
            ) : (
              <Button type="submit" disabled={!canSubmit} className="gap-2">
                {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {sensor ? "Aktywuj" : "Sprawdź"}
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

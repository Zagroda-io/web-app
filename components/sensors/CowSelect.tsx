"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useUser } from "@/context/UserContext"
import { getAnimals } from "@/lib/api/stado"
import type { Animal } from "@/lib/types/stado.types"

interface CowSelectProps {
  id?: string
  /** Id wybranej krowy albo pusty tekst. */
  value: string
  onChange: (animalId: string) => void
  disabled?: boolean
}

/**
 * Wybór krowy przy aktywacji czujnika. Pokazuje tylko krowy bez czujnika — krowa nosi jeden
 * czujnik, a zmianę robi się w jej profilu.
 */
export function CowSelect({ id, value, onChange, disabled }: CowSelectProps) {
  const { activeFarm } = useUser()
  const farmId = activeFarm?.id
  const [cows, setCows] = useState<Animal[] | null>(null)
  const [loadFailed, setLoadFailed] = useState(false)

  useEffect(() => {
    if (!farmId) return
    let cancelled = false
    getAnimals({ farmId, hasSensor: false, page: 0, size: 500 })
      .then((page) => {
        if (!cancelled) setCows(page.content)
      })
      .catch((err) => {
        console.error("Nie udało się pobrać krów bez czujnika:", err)
        if (!cancelled) setLoadFailed(true)
      })
    return () => {
      cancelled = true
    }
  }, [farmId])

  if (loadFailed) {
    return <p className="text-xs text-destructive">Nie udało się pobrać listy krów.</p>
  }

  const isLoading = cows === null
  if (!isLoading && cows.length === 0) {
    return (
      <p className="text-xs text-muted-foreground">
        Wszystkie krowy mają już czujnik.{" "}
        <Link href="/dashboard/stado" className="underline">
          Dodaj krowę
        </Link>{" "}
        albo odłącz czujnik w profilu krowy.
      </p>
    )
  }

  return (
    <Select value={value || undefined} onValueChange={onChange} disabled={disabled || isLoading}>
      <SelectTrigger id={id} className="w-full">
        <SelectValue placeholder={isLoading ? "Ładowanie krów…" : "Wybierz krowę"} />
      </SelectTrigger>
      <SelectContent>
        {cows?.map((cow) => (
          <SelectItem key={cow.id} value={cow.id}>
            {cow.name}
            {cow.earTagNumber ? (
              <span className="ml-2 font-mono text-[11px] text-muted-foreground">
                {cow.earTagNumber}
              </span>
            ) : null}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

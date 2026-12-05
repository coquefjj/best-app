import type { AppData } from '../types'
import { addDays } from './date'

/** True when food isn't being tracked this day (vacation): treat it as no data, not 0 kcal. */
export const isFoodSkipped = (data: AppData, iso: string) => !!data.foodSkipped?.[iso]

/** The run of back-to-back skipped days that holds this one, first and last day included. */
export function skippedRun(data: AppData, iso: string): { from: string; to: string; days: number } | null {
  if (!isFoodSkipped(data, iso)) return null
  let from = iso
  let to = iso
  let days = 1
  while (isFoodSkipped(data, addDays(from, -1))) { from = addDays(from, -1); days++ }
  while (isFoodSkipped(data, addDays(to, 1))) { to = addDays(to, 1); days++ }
  return { from, to, days }
}

/** Mark the dates as not tracked, or track them again. */
export function withFoodSkipped(prev: AppData, dates: string[], skipped: boolean): AppData {
  const next = { ...prev.foodSkipped }
  for (const d of dates) {
    if (skipped) next[d] = true
    else delete next[d]
  }
  return { ...prev, foodSkipped: next }
}

export function datesFrom(iso: string, days: number): string[] {
  return Array.from({ length: days }, (_, i) => addDays(iso, i))
}

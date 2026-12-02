import { getRecipeById } from '../data'
import type { PlannedMenu } from './menuBuilder'

function parseMinutes(raw: string): number {
  const hours = raw.match(/(\d+(?:\.\d+)?)\s*שע/)
  const mins = raw.match(/(\d+)\s*דק/)
  let total = 0
  if (hours) total += Number(hours[1]) * 60
  if (mins) total += Number(mins[1])
  if (!total) {
    const any = raw.match(/(\d+)/)
    if (any) total = Number(any[1])
  }
  return total || 30
}

export interface TimelineItem {
  id: string
  title: string
  startOffsetMin: number
  durationMin: number
  label: string
}

/** Build a backwards schedule ending at candle lighting (offset 0). */
export function buildFridayTimeline(menu: PlannedMenu): TimelineItem[] {
  const ids = Object.values(menu.friday).filter(Boolean) as string[]
  const recipes = ids
    .map((id) => getRecipeById(id))
    .filter(Boolean)
    .map((r) => ({
      id: r!.id,
      title: r!.title,
      durationMin: parseMinutes(r!.prepTime) + parseMinutes(r!.cookTime),
    }))
    .sort((a, b) => b.durationMin - a.durationMin)

  let cursor = 0
  const items: TimelineItem[] = []
  for (const r of recipes) {
    cursor += Math.max(20, Math.round(r.durationMin * 0.35))
    const startOffsetMin = -(cursor + r.durationMin)
    items.push({
      id: r.id,
      title: r.title,
      startOffsetMin,
      durationMin: r.durationMin,
      label: `התחילו כ־${Math.abs(Math.round(startOffsetMin / 60))} שע׳ ו־${Math.abs(startOffsetMin % 60)} דק׳ לפני הנרות`,
    })
  }
  return items.sort((a, b) => a.startOffsetMin - b.startOffsetMin)
}

export function formatOffset(min: number): string {
  const abs = Math.abs(min)
  const h = Math.floor(abs / 60)
  const m = abs % 60
  if (min >= 0) return 'עם הדלקת הנרות'
  if (h === 0) return `−${m} דק׳`
  return `−${h}:${String(m).padStart(2, '0')}`
}

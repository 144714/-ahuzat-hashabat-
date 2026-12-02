export interface ShabbatTimes {
  title: string
  hebrewDate: string
  candleLighting?: string
  havdalah?: string
  parasha?: string
  items: { title: string; date: string; category: string }[]
}

function parseHebcalDate(iso: string): Date {
  return new Date(iso)
}

export async function fetchShabbatTimes(geonameid: number): Promise<ShabbatTimes | null> {
  try {
    const res = await fetch(
      `https://www.hebcal.com/shabbat?cfg=json&geonameid=${geonameid}&M=on&b=18&lg=h`,
    )
    if (!res.ok) return null
    const data = (await res.json()) as {
      title?: string
      items?: { title: string; date: string; category: string; hebrew?: string }[]
    }
    const items = data.items ?? []
    const candles = items.find((i) => i.category === 'candles')
    const havdalah = items.find((i) => i.category === 'havdalah')
    const heb = items.find((i) => i.category === 'hebdate')
    const parasha = items.find((i) => i.category === 'parashat')
    return {
      title: data.title ?? 'שבת קרובה',
      hebrewDate: heb?.hebrew ?? heb?.title ?? '',
      candleLighting: candles?.date,
      havdalah: havdalah?.date,
      parasha: parasha?.title,
      items: items.map((i) => ({
        title: i.title,
        date: i.date,
        category: i.category,
      })),
    }
  } catch {
    return null
  }
}

/** @deprecated use fetchShabbatTimes */
export function fetchJerusalemShabbat() {
  return fetchShabbatTimes(281184)
}

export function formatTimeHe(iso?: string): string {
  if (!iso) return '—'
  return parseHebcalDate(iso).toLocaleTimeString('he-IL', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function countdownParts(targetIso?: string): {
  label: string
  totalMs: number
  days: number
  hours: number
  minutes: number
  seconds: number
  passed: boolean
} | null {
  if (!targetIso) return null
  const totalMs = parseHebcalDate(targetIso).getTime() - Date.now()
  const passed = totalMs <= 0
  const abs = Math.abs(totalMs)
  const days = Math.floor(abs / 86400000)
  const hours = Math.floor((abs % 86400000) / 3600000)
  const minutes = Math.floor((abs % 3600000) / 60000)
  const seconds = Math.floor((abs % 60000) / 1000)
  return {
    label: passed ? 'נכנסה שבת' : 'עד הדלקת נרות',
    totalMs,
    days,
    hours,
    minutes,
    seconds,
    passed,
  }
}

export interface ShabbatTimes {
  title: string
  hebrewDate: string
  candleLighting?: string
  havdalah?: string
  items: { title: string; date: string; category: string }[]
}

function parseHebcalDate(iso: string): Date {
  return new Date(iso)
}

export async function fetchJerusalemShabbat(): Promise<ShabbatTimes | null> {
  try {
    const res = await fetch(
      'https://www.hebcal.com/shabbat?cfg=json&geonameid=281184&M=on&b=18&lg=h',
    )
    if (!res.ok) return null
    const data = (await res.json()) as {
      title?: string
      date?: string
      items?: { title: string; date: string; category: string; hebrew?: string }[]
    }
    const items = data.items ?? []
    const candles = items.find((i) => i.category === 'candles')
    const havdalah = items.find((i) => i.category === 'havdalah')
    const heb = items.find((i) => i.category === 'hebdate')
    return {
      title: data.title ?? 'שבת בירושלים',
      hebrewDate: heb?.hebrew ?? heb?.title ?? '',
      candleLighting: candles?.date,
      havdalah: havdalah?.date,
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

export function nextFridayApprox(): Date {
  const d = new Date()
  const day = d.getDay()
  const add = (5 - day + 7) % 7 || 7
  const friday = new Date(d)
  friday.setDate(d.getDate() + (day === 5 && d.getHours() < 18 ? 0 : add === 7 && day !== 5 ? 0 : add))
  if (day === 5) friday.setDate(d.getDate())
  else {
    const delta = (5 - day + 7) % 7
    friday.setDate(d.getDate() + (delta === 0 ? 7 : delta))
  }
  friday.setHours(18, 0, 0, 0)
  return friday
}

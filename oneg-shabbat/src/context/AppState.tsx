import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { unlockMessage } from '../lib/achievements'
import {
  emptyMenu,
  type MealKind,
  type MealSlot,
  type PlannedMenu,
} from '../lib/menuBuilder'

export interface ShopItem {
  id: string
  name: string
  from: string[]
  checked: boolean
}

interface Toast {
  id: number
  message: string
}

interface AppStateValue {
  favorites: string[]
  toggleFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
  recent: string[]
  pushRecent: (id: string) => void
  notes: Record<string, string>
  setNote: (id: string, note: string) => void
  menu: PlannedMenu
  setMenuSlot: (meal: MealKind, slot: MealSlot, recipeId: string | null) => void
  replaceMenu: (menu: PlannedMenu) => void
  clearMenu: () => void
  shopping: ShopItem[]
  setShopping: (items: ShopItem[]) => void
  toggleShopItem: (id: string) => void
  clearCheckedShopping: () => void
  addShopFromIngredients: (items: { name: string; from: string[] }[]) => void
  toasts: Toast[]
  toast: (message: string) => void
  dismissToast: (id: number) => void
  candlelight: boolean
  setCandlelight: (on: boolean) => void
  cityId: string
  setCityId: (id: string) => void
  guests: number
  setGuests: (n: number) => void
  achievements: string[]
  unlock: (id: string) => void
  ambiance: boolean
  setAmbiance: (on: boolean) => void
  cooked: string[]
  markCooked: (id: string) => void
}

const AppStateContext = createContext<AppStateValue | null>(null)
let toastSeq = 1

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useLocalStorage<string[]>('oneg-favs', [])
  const [recent, setRecent] = useLocalStorage<string[]>('oneg-recent', [])
  const [notes, setNotes] = useLocalStorage<Record<string, string>>('oneg-notes', {})
  const [menu, setMenu] = useLocalStorage<PlannedMenu>('oneg-menu', emptyMenu())
  const [shopping, setShopping] = useLocalStorage<ShopItem[]>('oneg-shop', [])
  const [candlelight, setCandlelightState] = useLocalStorage('oneg-candle', true)
  const [cityId, setCityId] = useLocalStorage('oneg-city', 'jerusalem')
  const [guests, setGuests] = useLocalStorage('oneg-guests', 6)
  const [achievements, setAchievements] = useLocalStorage<string[]>('oneg-achievements', [])
  const [ambiance, setAmbiance] = useLocalStorage('oneg-ambiance', false)
  const [cooked, setCooked] = useLocalStorage<string[]>('oneg-cooked', [])
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => {
    document.documentElement.classList.add('theme-hasidic')
    document.documentElement.classList.toggle('theme-candle', candlelight)
  }, [candlelight])

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toast = useCallback(
    (message: string) => {
      const id = toastSeq++
      setToasts((prev) => [...prev.slice(-4), { id, message }])
      window.setTimeout(() => dismissToast(id), 3400)
    },
    [dismissToast],
  )

  const unlock = useCallback(
    (id: string) => {
      setAchievements((prev) => {
        if (prev.includes(id)) return prev
        queueMicrotask(() => toast(unlockMessage(id)))
        return [...prev, id]
      })
    },
    [setAchievements, toast],
  )

  const setCandlelight = useCallback(
    (on: boolean) => {
      setCandlelightState(on)
      if (on) unlock('candlelight')
    },
    [setCandlelightState, unlock],
  )

  const toggleFavorite = useCallback(
    (id: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(id)
        queueMicrotask(() => {
          toast(exists ? 'הוסר מהמועדפים' : 'נשמר במועדפים')
          if (!exists) unlock('first-fav')
        })
        return exists ? prev.filter((x) => x !== id) : [...prev, id]
      })
    },
    [setFavorites, toast, unlock],
  )

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites])

  const pushRecent = useCallback(
    (id: string) => {
      setRecent((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 16))
    },
    [setRecent],
  )

  const setNote = useCallback(
    (id: string, note: string) => {
      setNotes((prev) => ({ ...prev, [id]: note }))
    },
    [setNotes],
  )

  const setMenuSlot = useCallback(
    (meal: MealKind, slot: MealSlot, recipeId: string | null) => {
      setMenu((prev) => {
        const copy: PlannedMenu = {
          friday: { ...prev.friday },
          saturday: { ...prev.saturday },
        }
        if (recipeId) copy[meal][slot] = recipeId
        else delete copy[meal][slot]
        return copy
      })
    },
    [setMenu],
  )

  const replaceMenu = useCallback(
    (next: PlannedMenu) => {
      setMenu(next)
      toast('תפריט חכם נוצר לשבת')
      unlock('menu-maker')
    },
    [setMenu, toast, unlock],
  )

  const clearMenu = useCallback(() => {
    setMenu(emptyMenu())
    toast('התפריט אופס')
  }, [setMenu, toast])

  const toggleShopItem = useCallback(
    (id: string) => {
      setShopping((prev) =>
        prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item)),
      )
    },
    [setShopping],
  )

  const clearCheckedShopping = useCallback(() => {
    setShopping((prev) => prev.filter((i) => !i.checked))
    toast('פריטים מסומנים הוסרו')
  }, [setShopping, toast])

  const addShopFromIngredients = useCallback(
    (items: { name: string; from: string[] }[]) => {
      setShopping((prev) => {
        const map = new Map(prev.map((p) => [p.name, p]))
        for (const item of items) {
          const existing = map.get(item.name)
          if (existing) {
            map.set(item.name, {
              ...existing,
              from: [...new Set([...existing.from, ...item.from])],
            })
          } else {
            map.set(item.name, {
              id: `s-${Math.random().toString(36).slice(2, 9)}`,
              name: item.name,
              from: item.from,
              checked: false,
            })
          }
        }
        return [...map.values()]
      })
      toast(`נוספו ${items.length} מצרכים לרשימה`)
      unlock('shopper')
    },
    [setShopping, toast, unlock],
  )

  const markCooked = useCallback(
    (id: string) => {
      setCooked((prev) => (prev.includes(id) ? prev : [...prev, id]))
    },
    [setCooked],
  )

  const value = useMemo<AppStateValue>(
    () => ({
      favorites,
      toggleFavorite,
      isFavorite,
      recent,
      pushRecent,
      notes,
      setNote,
      menu,
      setMenuSlot,
      replaceMenu,
      clearMenu,
      shopping,
      setShopping,
      toggleShopItem,
      clearCheckedShopping,
      addShopFromIngredients,
      toasts,
      toast,
      dismissToast,
      candlelight,
      setCandlelight,
      cityId,
      setCityId,
      guests,
      setGuests,
      achievements,
      unlock,
      ambiance,
      setAmbiance,
      cooked,
      markCooked,
    }),
    [
      favorites,
      toggleFavorite,
      isFavorite,
      recent,
      pushRecent,
      notes,
      setNote,
      menu,
      setMenuSlot,
      replaceMenu,
      clearMenu,
      shopping,
      setShopping,
      toggleShopItem,
      clearCheckedShopping,
      addShopFromIngredients,
      toasts,
      toast,
      dismissToast,
      candlelight,
      setCandlelight,
      cityId,
      setCityId,
      guests,
      setGuests,
      achievements,
      unlock,
      ambiance,
      setAmbiance,
      cooked,
      markCooked,
    ],
  )

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export function useAppState() {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider')
  return ctx
}

import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { CandleAmbiance } from './components/CandleAmbiance'
import { CommandPalette } from './components/CommandPalette'
import { FloatingLetters } from './components/FloatingLetters'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { KitchenTimers } from './components/KitchenTimers'
import { MusicPlayer } from './components/MusicPlayer'
import { ShabbatLock } from './components/ShabbatLock'
import { ShortcutsHelp } from './components/ShortcutsHelp'
import { Splash } from './components/Splash'
import { Starfield } from './components/Starfield'
import { ToastStack } from './components/ToastStack'
import { AppStateProvider } from './context/AppState'
import { BrowsePage } from './pages/BrowsePage'
import { CollectionsPage } from './pages/CollectionsPage'
import { FavoritesPage } from './pages/FavoritesPage'
import { HavdalahPage } from './pages/HavdalahPage'
import { HomePage } from './pages/HomePage'
import { LeilShabbatPage } from './pages/LeilShabbatPage'
import { PlaceCardsPage } from './pages/PlaceCardsPage'
import { PlannerPage } from './pages/PlannerPage'
import { RecipePage } from './pages/RecipePage'
import { RoulettePage } from './pages/RoulettePage'
import { SeudahPrintPage } from './pages/SeudahPrintPage'
import { ShoppingPage } from './pages/ShoppingPage'
import { SpiritPage } from './pages/SpiritPage'
import { StudioPage } from './pages/StudioPage'
import { TablePage } from './pages/TablePage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])
  return null
}

function AppRoutes() {
  return (
    <>
      <Starfield />
      <FloatingLetters />
      <div className="site-vignette" />
      <ScrollToTop />
      <Header />
      <ShabbatLock />
      <main className="page-enter">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/recipe/:id" element={<RecipePage />} />
          <Route path="/planner" element={<PlannerPage />} />
          <Route path="/shopping" element={<ShoppingPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/roulette" element={<RoulettePage />} />
          <Route path="/studio" element={<StudioPage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/spirit" element={<SpiritPage />} />
          <Route path="/seudah" element={<SeudahPrintPage />} />
          <Route path="/leil" element={<LeilShabbatPage />} />
          <Route path="/table" element={<TablePage />} />
          <Route path="/havdalah" element={<HavdalahPage />} />
          <Route path="/places" element={<PlaceCardsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <ToastStack />
      <CommandPalette />
      <ShortcutsHelp />
      <CandleAmbiance />
      <KitchenTimers />
      <MusicPlayer />
      <Splash />
    </>
  )
}

export default function App() {
  return (
    <AppStateProvider>
      <AppRoutes />
    </AppStateProvider>
  )
}

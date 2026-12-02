export interface Track {
  id: string
  title: string
  artist: string
  src: string
}

/** CC BY-NC-SA 3.0 — Kaphtziel album on Internet Archive */
export const onegPlaylist: Track[] = [
  {
    id: 'lecha-dodi',
    title: 'לכה דודי / מזמור לדוד',
    artist: 'kaphtziel · ניגון לשבת',
    src: '/music/lecha-dodi.mp3',
  },
  {
    id: 'tzama',
    title: 'צמאה לך נפשי',
    artist: 'kaphtziel · ניגון חסידי',
    src: '/music/tzama.mp3',
  },
  {
    id: 'kol-haolam',
    title: 'כל העולם כולו',
    artist: 'kaphtziel · שמחת שבת',
    src: '/music/kol-haolam.mp3',
  },
  {
    id: 'holy-world',
    title: 'כל העולם קדוש',
    artist: 'kaphtziel · השראה',
    src: '/music/shalom-aleichem-ish.mp3',
  },
  {
    id: 'emet',
    title: 'אמת',
    artist: 'kaphtziel · ניגון עמוק',
    src: '/music/emet.mp3',
  },
]

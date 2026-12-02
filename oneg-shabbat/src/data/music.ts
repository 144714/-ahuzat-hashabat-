export interface Track {
  id: string
  title: string
  artist: string
  src: string
}

/** ניגונים ברישיון ייחוס־לא־מסחרי־שיתוף־זהה 3.0 — אלבום קפטזיאל בארכיון האינטרנט */
export const onegPlaylist: Track[] = [
  {
    id: 'lecha-dodi',
    title: 'לכה דודי / מזמור לדוד',
    artist: 'קפטזיאל · ניגון לשבת',
    src: '/music/lecha-dodi.mp3',
  },
  {
    id: 'tzama',
    title: 'צמאה לך נפשי',
    artist: 'קפטזיאל · ניגון חסידי',
    src: '/music/tzama.mp3',
  },
  {
    id: 'kol-haolam',
    title: 'כל העולם כולו',
    artist: 'קפטזיאל · שמחת שבת',
    src: '/music/kol-haolam.mp3',
  },
  {
    id: 'holy-world',
    title: 'כל העולם קדוש',
    artist: 'קפטזיאל · השראה',
    src: '/music/shalom-aleichem-ish.mp3',
  },
  {
    id: 'emet',
    title: 'אמת',
    artist: 'קפטזיאל · ניגון עמוק',
    src: '/music/emet.mp3',
  },
]

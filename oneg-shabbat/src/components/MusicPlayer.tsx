import { useEffect, useRef, useState } from 'react'
import { onegPlaylist } from '../data/music'
import { useAppState } from '../context/AppState'
import { useLocalStorage } from '../hooks/useLocalStorage'

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const { toast } = useAppState()
  const [index, setIndex] = useLocalStorage('oneg-track', 0)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useLocalStorage('oneg-vol', 0.55)
  const safeIndex = ((index % onegPlaylist.length) + onegPlaylist.length) % onegPlaylist.length
  const track = onegPlaylist[safeIndex]

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume
  }, [volume])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const wasPlaying = playing
    audio.src = track.src
    audio.load()
    if (wasPlaying) {
      void audio.play().catch(() => setPlaying(false))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only react to track changes
  }, [track.src])

  async function toggle() {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }
    try {
      if (!audio.src.endsWith(track.src) && audio.getAttribute('src') !== track.src) {
        audio.src = track.src
      }
      await audio.play()
      setPlaying(true)
      toast('ניגוני עונג שבת ברקע')
    } catch {
      toast('לחצו שוב כדי להפעיל את הניגונים')
    }
  }

  return (
    <div className={`music-dock ${playing ? 'is-playing' : ''}`}>
      <audio
        ref={audioRef}
        preload="metadata"
        onEnded={() => setIndex((i) => (i + 1) % onegPlaylist.length)}
      />
      <div className="music-dock__meta">
        <p className="eyebrow">ניגוני עונג שבת · חסידי</p>
        <strong>{track.title}</strong>
        <small>{track.artist}</small>
      </div>
      <div className="music-dock__controls">
        <button
          type="button"
          className="btn btn--ghost light"
          onClick={() => setIndex((i) => (i - 1 + onegPlaylist.length) % onegPlaylist.length)}
          aria-label="שיר קודם"
        >
          ‹
        </button>
        <button type="button" className="btn music-play" onClick={() => void toggle()}>
          {playing ? 'השהה' : 'נגנו'}
        </button>
        <button
          type="button"
          className="btn btn--ghost light"
          onClick={() => setIndex((i) => (i + 1) % onegPlaylist.length)}
          aria-label="שיר הבא"
        >
          ›
        </button>
        <label className="music-vol">
          <span className="sr-only">עוצמה</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
          />
        </label>
      </div>
    </div>
  )
}

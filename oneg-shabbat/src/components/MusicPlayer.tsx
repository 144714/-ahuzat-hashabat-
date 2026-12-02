import { useEffect, useRef, useState } from 'react'
import { onegPlaylist } from '../data/music'
import { useAppState } from '../context/AppState'
import { useLocalStorage } from '../hooks/useLocalStorage'

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const ctxRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const rafRef = useRef<number>(0)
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
    if (wasPlaying) void audio.play().catch(() => setPlaying(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track.src])

  useEffect(() => {
    if (!playing) {
      cancelAnimationFrame(rafRef.current)
      return
    }
    const audio = audioRef.current
    const canvas = canvasRef.current
    if (!audio || !canvas) return

    try {
      if (!ctxRef.current) {
        const actx = new AudioContext()
        const source = actx.createMediaElementSource(audio)
        const analyser = actx.createAnalyser()
        analyser.fftSize = 64
        source.connect(analyser)
        analyser.connect(actx.destination)
        ctxRef.current = actx
        analyserRef.current = analyser
      }
      void ctxRef.current.resume()
    } catch {
      return
    }

    const analyser = analyserRef.current
    if (!analyser) return
    const data = new Uint8Array(analyser.frequencyBinCount)
    const c = canvas.getContext('2d')
    if (!c) return

    const draw = () => {
      analyser.getByteFrequencyData(data)
      const { width, height } = canvas
      c.clearRect(0, 0, width, height)
      const barW = width / data.length
      for (let i = 0; i < data.length; i++) {
        const h = (data[i] / 255) * height
        const grad = c.createLinearGradient(0, height - h, 0, height)
        grad.addColorStop(0, '#f0d7a0')
        grad.addColorStop(1, '#8b2e45')
        c.fillStyle = grad
        c.fillRect(i * barW, height - h, barW * 0.7, h)
      }
      rafRef.current = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(rafRef.current)
  }, [playing])

  async function toggle() {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }
    try {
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
        crossOrigin="anonymous"
        onEnded={() => setIndex((i) => (i + 1) % onegPlaylist.length)}
      />
      <canvas ref={canvasRef} className="music-viz" width={320} height={36} aria-hidden />
      <div className="music-dock__meta">
        <p className="eyebrow">ניגוני עונג שבת · {onegPlaylist.length} רצועות</p>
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

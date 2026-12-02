const LETTERS = ['ש', 'ב', 'ת', 'ש', 'ל', 'ו', 'ם', 'ע', 'ו', 'נ', 'ג']

export function FloatingLetters() {
  return (
    <div className="float-letters" aria-hidden>
      {LETTERS.map((ch, i) => (
        <span key={`${ch}-${i}`} style={{ ['--i' as string]: i }}>
          {ch}
        </span>
      ))}
    </div>
  )
}

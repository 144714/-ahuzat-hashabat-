/** שמי לילה דקורטיביים לאווירה חסידית אפלה */
export function Starfield() {
  return (
    <div className="starfield" aria-hidden>
      {Array.from({ length: 24 }, (_, i) => (
        <span key={i} style={{ ['--i' as string]: i }} />
      ))}
    </div>
  )
}

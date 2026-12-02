import { Link } from 'react-router-dom'
import { recipes } from '../data'

/** Time-of-week suggestion layer */
export function MomentRecipe() {
  const day = new Date().getDay()
  const hour = new Date().getHours()
  let pick = recipes[0]
  if (day === 5 && hour < 16) pick = recipes.find((r) => r.id === 'challah-classic') ?? pick
  else if (day === 5) pick = recipes.find((r) => r.id === 'chicken-soup') ?? pick
  else if (day === 6 && hour < 14) pick = recipes.find((r) => r.id === 'cholent-classic') ?? pick
  else if (day === 6) pick = recipes.find((r) => r.id === 'honey-cake') ?? pick
  else pick = recipes.find((r) => r.id === 'salmon-honey-mustard') ?? pick

  const label =
    day === 5 && hour < 16
      ? 'שישי בבוקר · אפייה'
      : day === 5
        ? 'שישי אחר הצהריים · מרק'
        : day === 6 && hour < 14
          ? 'שבת בבוקר · חמין'
          : day === 6
            ? 'שבת אחה״צ · מתוק'
            : 'השבוע · השראה לשולחן'

  return (
    <div className="moment-card">
      <div>
        <p className="eyebrow">{label}</p>
        <h3>{pick.title}</h3>
        <p>{pick.blurb}</p>
        <Link className="btn" to={`/recipe/${pick.id}`}>
          למתכון הרגע
        </Link>
      </div>
      <img src={pick.image} alt={pick.imageAlt} />
    </div>
  )
}

import { Link } from 'react-router-dom'
import type { Recipe } from '../types'
import { getCategoryName } from '../data'
import { useAppState } from '../context/AppState'

interface Props {
  recipe: Recipe
  index?: number
}

export function RecipeCard({ recipe, index = 0 }: Props) {
  const { isFavorite } = useAppState()
  return (
    <Link
      to={`/recipe/${recipe.id}`}
      className="recipe-card"
      style={{ animationDelay: `${Math.min(index, 8) * 0.06}s` }}
    >
      <div className="recipe-card__media">
        <img src={recipe.image} alt={recipe.imageAlt} loading="lazy" />
        {isFavorite(recipe.id) ? <span className="fav-dot" title="מועדף" /> : null}
      </div>
      <div className="recipe-card__body">
        <div className="recipe-card__meta">
          <span className="tag">{recipe.kashrut}</span>
          <span className="tag">{recipe.style}</span>
          <span>{getCategoryName(recipe.category)}</span>
        </div>
        <h3>{recipe.title}</h3>
        <p>{recipe.blurb}</p>
        <div className="recipe-card__footer">
          <span>{recipe.servings}</span>
          <span>
            {recipe.prepTime} · {recipe.cookTime}
          </span>
        </div>
      </div>
    </Link>
  )
}

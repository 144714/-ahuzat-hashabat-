import { getRecipeById } from '../data'
import { useAppState } from '../context/AppState'
import { RecipeCard } from '../components/RecipeCard'

export function FavoritesPage() {
  const { favorites, recent } = useAppState()
  const favRecipes = favorites.map((id) => getRecipeById(id)).filter(Boolean)
  const recentRecipes = recent.map((id) => getRecipeById(id)).filter(Boolean)

  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <div>
            <h1 className="section__title">השולחן שלי</h1>
            <p className="section__sub">מועדפים ונצפים לאחרונה — נשמרים במכשיר שלכם.</p>
          </div>
        </div>

        <h2 className="section__title" style={{ fontSize: '1.6rem', marginBottom: '1rem' }}>
          מועדפים
        </h2>
        {!favRecipes.length ? (
          <div className="empty-state" style={{ marginBottom: '2rem' }}>
            עדיין אין מועדפים — לחצו על הלב בדף מתכון.
          </div>
        ) : (
          <div className="recipe-grid" style={{ marginBottom: '3rem' }}>
            {favRecipes.map((recipe, index) =>
              recipe ? <RecipeCard key={recipe.id} recipe={recipe} index={index} /> : null,
            )}
          </div>
        )}

        <h2 className="section__title" style={{ fontSize: '1.6rem', marginBottom: '1rem' }}>
          נצפו לאחרונה
        </h2>
        {!recentRecipes.length ? (
          <div className="empty-state">עדיין לא גלשתם למתכונים.</div>
        ) : (
          <div className="recipe-grid">
            {recentRecipes.map((recipe, index) =>
              recipe ? <RecipeCard key={recipe.id} recipe={recipe} index={index} /> : null,
            )}
          </div>
        )}
      </div>
    </section>
  )
}

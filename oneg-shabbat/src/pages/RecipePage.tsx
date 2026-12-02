import { Link, useParams } from 'react-router-dom'
import { getCategoryName, getRecipeById } from '../data'

export function RecipePage() {
  const { id } = useParams()
  const recipe = id ? getRecipeById(id) : undefined

  if (!recipe) {
    return (
      <section className="section">
        <div className="container empty-state">
          <p>המתכון לא נמצא.</p>
          <p style={{ marginTop: '1rem' }}>
            <Link className="btn" to="/browse">
              חזרה לכל המתכונים
            </Link>
          </p>
        </div>
      </section>
    )
  }

  return (
    <article className="detail">
      <div className="detail-hero">
        <img src={recipe.image} alt={recipe.imageAlt} />
        <div className="detail-hero__veil" />
        <div className="container detail-hero__content">
          <Link className="back-link" to="/browse">
            ← חזרה למתכונים
          </Link>
          <p>{getCategoryName(recipe.category)}</p>
          <h1>{recipe.title}</h1>
          <p>{recipe.blurb}</p>
        </div>
      </div>

      <div className="container">
        <div className="detail-panel">
          <div className="stats">
            <div className="stat">
              <small>מנות</small>
              <strong>{recipe.servings}</strong>
            </div>
            <div className="stat">
              <small>הכנה</small>
              <strong>{recipe.prepTime}</strong>
            </div>
            <div className="stat">
              <small>בישול</small>
              <strong>{recipe.cookTime}</strong>
            </div>
            <div className="stat">
              <small>כשרות</small>
              <strong>{recipe.kashrut}</strong>
            </div>
          </div>

          <div className="detail-grid">
            <div>
              <h2>מצרכים</h2>
              <ul className="ingredient-list">
                {recipe.ingredients.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2>אופן ההכנה</h2>
              <ol className="step-list">
                {recipe.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <h2>טיפים</h2>
            <ul className="tip-list">
              {recipe.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
            <div className="tag-row">
              {recipe.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

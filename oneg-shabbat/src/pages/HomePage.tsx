import { Link } from 'react-router-dom'
import { categories, getFeaturedRecipes, recipes } from '../data'
import { RecipeCard } from '../components/RecipeCard'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=1800&q=80'

export function HomePage() {
  const featured = getFeaturedRecipes()

  return (
    <>
      <section className="hero" aria-label="פתח">
        <div className="hero__media">
          <img
            src={HERO_IMAGE}
            alt="חלות זהובות טריות לשולחן השבת"
          />
          <div className="hero__veil" />
        </div>
        <div className="container hero__content">
          <p className="hero__brand">עונג שבת</p>
          <h1 className="hero__headline">השולחן מתמלא ריחות של בית</h1>
          <p className="hero__lead">
            מתכונים יהודיים אמיתיים לשבת — מחלה קלועה ועד חמין של לילה, עם תמונות שמעוררות תיאבון.
          </p>
          <Link className="btn" to="/browse">
            לעיון במתכונים
          </Link>
        </div>
      </section>

      <section className="section" id="categories">
        <div className="container">
          <div className="section__head">
            <div>
              <h2 className="section__title">לפי קטגוריה</h2>
              <p className="section__sub">מסלול מלא לשולחן השבת — מהקידוש ועד הקינוח.</p>
            </div>
            <Link className="btn btn--ghost" to="/browse">
              כל המתכונים
            </Link>
          </div>
          <div className="category-rail">
            {categories.map((category) => (
              <Link
                key={category.id}
                className="category-chip"
                to={`/browse?category=${category.id}`}
              >
                <strong>{category.name}</strong>
                <span>{category.description}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="recipes" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section__head">
            <div>
              <h2 className="section__title">נבחרי השולחן</h2>
              <p className="section__sub">
                {recipes.length} מתכונים מוכנים — כאן כמה מהאהובים ביותר להתחיל איתם.
              </p>
            </div>
          </div>
          <div className="recipe-grid">
            {featured.map((recipe, index) => (
              <RecipeCard key={recipe.id} recipe={recipe} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

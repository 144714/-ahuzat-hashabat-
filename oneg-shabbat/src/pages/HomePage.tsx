import { Link } from 'react-router-dom'
import { categories, getFeaturedRecipes, recipes } from '../data'
import { RecipeCard } from '../components/RecipeCard'
import { MomentRecipe } from '../components/MomentRecipe'
import { Reveal } from '../components/Reveal'
import { ShabbatClock } from '../components/ShabbatClock'
import { useAppState } from '../context/AppState'
import { getRecipeById } from '../data'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=1800&q=80'

export function HomePage() {
  const featured = getFeaturedRecipes()
  const { recent, favorites } = useAppState()
  const recentRecipes = recent
    .map((id) => getRecipeById(id))
    .filter(Boolean)
    .slice(0, 3)

  return (
    <>
      <section className="hero" aria-label="פתח">
        <div className="hero__media">
          <img src={HERO_IMAGE} alt="חלות זהובות טריות לשולחן השבת" />
          <div className="hero__veil" />
          <div className="hero__orbs" aria-hidden>
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className="container hero__content">
          <p className="hero__brand">עונג שבת</p>
          <h1 className="hero__headline">השולחן מתמלא ריחות של בית</h1>
          <p className="hero__lead">
            {recipes.length} מתכוני שבת מטורפים — חלות, דגים, מרקים, בשר, חמין, סלטים, קינוחים ומשקאות —
            באווירה חסידית אפלה עם ניגונים ונרות.
          </p>
          <div className="action-row hero-actions hero-cta-stack">
            <Link className="btn" to="/browse">
              לכל המתכונים
            </Link>
            <Link className="btn btn--ghost light" to="/collections">
              אוספים מוכנים
            </Link>
            <Link className="btn btn--ghost light" to="/roulette">
              רולטת שבת
            </Link>
          </div>
          <div className="mega-stat">
            <span>{recipes.length} מתכונים</span>
            <span>9 קטגוריות</span>
            <span>ניגונים + נרות</span>
            <span>תפריט + קניות</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2.5rem', paddingBottom: '1rem' }}>
        <div className="container">
          <Reveal>
            <div className="hasidic-ribbon">
              <p>
                אווירה חסידית · לחצו <strong>נגנו</strong> לניגונים · הדליקו <strong>נרות</strong> ·{' '}
                <kbd>שליטה</kbd>/<kbd>⌘</kbd>+<kbd>K</kbd> לחיפוש
              </p>
              <Link className="btn btn--ghost" to="/spirit">
                ברכות וזמירות
              </Link>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ShabbatClock />
          </Reveal>
          <Reveal delay={120}>
            <MomentRecipe />
          </Reveal>
        </div>
      </section>

      <section className="section feature-strip" id="features">
        <div className="container">
          <div className="section__head">
            <div>
              <h2 className="section__title">מתכונים ואווירה</h2>
              <p className="section__sub">התמקדות במה שחשוב: אוכל מושלם ושולחן שמרגיש שבת.</p>
            </div>
          </div>
          <Reveal>
            <div className="feature-grid feature-grid--dense">
              <Link to="/browse" className="feature-tile">
                <strong>ספריית מתכונים</strong>
                <span>{recipes.length} מנות לכל מה שצריך על השולחן</span>
              </Link>
              <Link to="/collections" className="feature-tile">
                <strong>אוספים מוכנים</strong>
                <span>אשכנזי, מודרני, חמין, חסידי ועוד</span>
              </Link>
              <Link to="/planner" className="feature-tile">
                <strong>מתכנן תפריט</strong>
                <span>שישי + שבת עם איזון כשרות</span>
              </Link>
              <Link to="/shopping" className="feature-tile">
                <strong>רשימת קניות</strong>
                <span>איחוד מצרכים מהתפריט</span>
              </Link>
              <Link to="/roulette" className="feature-tile">
                <strong>רולטת שבת</strong>
                <span>כשאין השראה — הספינים מחליטים</span>
              </Link>
              <Link to="/spirit" className="feature-tile">
                <strong>ברכות וזמירות</strong>
                <span>אווירת שבת ליד השולחן</span>
              </Link>
              <Link to="/favorites" className="feature-tile">
                <strong>השולחן שלי</strong>
                <span>
                  {favorites.length} מועדפים · {recent.length} נצפו לאחרונה
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="categories" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section__head">
            <div>
              <h2 className="section__title">לפי קטגוריה</h2>
              <p className="section__sub">מסלול מלא לשולחן השבת — מהקידוש ועד הקינוח.</p>
            </div>
            <Link className="btn btn--ghost" to="/browse">
              כל המתכונים ({recipes.length})
            </Link>
          </div>
          <div className="category-rail">
            {categories.map((category) => {
              const count = recipes.filter((r) => r.category === category.id).length
              return (
                <Link
                  key={category.id}
                  className="category-chip"
                  to={`/browse?category=${category.id}`}
                >
                  <strong>
                    {category.name} · {count}
                  </strong>
                  <span>{category.description}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section" id="recipes" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section__head">
            <div>
              <h2 className="section__title">נבחרי השולחן</h2>
              <p className="section__sub">נקודת פתיחה מושלמת לארוחה חגיגית.</p>
            </div>
          </div>
          <div className="recipe-grid">
            {featured.map((recipe, index) => (
              <RecipeCard key={recipe.id} recipe={recipe} index={index} />
            ))}
          </div>
        </div>
      </section>

      {recentRecipes.length ? (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section__head">
              <div>
                <h2 className="section__title">חזרתם לכאן</h2>
                <p className="section__sub">המתכונים שפתחתם לאחרונה.</p>
              </div>
            </div>
            <div className="recipe-grid">
              {recentRecipes.map((recipe, index) =>
                recipe ? <RecipeCard key={recipe.id} recipe={recipe} index={index} /> : null,
              )}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}

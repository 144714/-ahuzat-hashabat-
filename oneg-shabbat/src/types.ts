export type Kashrut = 'בשרי' | 'חלבי' | 'פרווה'
export type Style = 'מסורתי' | 'מודרני'

export type CategoryId =
  | 'challah'
  | 'fish'
  | 'soup'
  | 'meat'
  | 'cholent'
  | 'salad'
  | 'sides'
  | 'dessert'
  | 'drinks'

export interface Category {
  id: CategoryId
  name: string
  description: string
}

export interface Recipe {
  id: string
  title: string
  blurb: string
  category: CategoryId
  kashrut: Kashrut
  style: Style
  servings: string
  prepTime: string
  cookTime: string
  ingredients: string[]
  steps: string[]
  tips: string[]
  tags: string[]
  image: string
  imageAlt: string
}

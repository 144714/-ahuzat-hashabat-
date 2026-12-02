export interface Achievement {
  id: string
  title: string
  description: string
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-fav', title: 'לב ראשון', description: 'שמרתם מתכון למועדפים' },
  { id: 'menu-maker', title: 'עורך השולחן', description: 'יצרתם תפריט חכם' },
  { id: 'shopper', title: 'מלך/מלכת הקניות', description: 'מילאתם רשימת קניות' },
  { id: 'cook-mode', title: 'השף בחלוק', description: 'נכנסתם למצב בישול' },
  { id: 'roulette', title: 'יד הגורל', description: 'סובבתם את רולטת השבת' },
  { id: 'candlelight', title: 'אור נרות', description: 'הדלקתם מצב אווירת נרות' },
  { id: 'spirit', title: 'נשמת השבת', description: 'פתחתם ברכות וזמירות' },
  { id: 'collector', title: 'אוסף מלא', description: 'טענתם אוסף מוכן לתפריט' },
]

export function unlockMessage(id: string): string {
  const a = ACHIEVEMENTS.find((x) => x.id === id)
  return a ? `הישג נפתח: ${a.title}` : 'הישג חדש!'
}

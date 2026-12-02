export interface Substitution {
  ingredient: string
  swaps: string[]
}

export const substitutions: Substitution[] = [
  { ingredient: 'חמאה', swaps: ['מרגרינה פרווה', 'שמן קוקוס', 'שמן זית (למלוח)'] },
  { ingredient: 'חלב', swaps: ['משקה שקדים', 'מים + כף שמן', 'מי קוקוס'] },
  { ingredient: 'דבש', swaps: ['סילאן', 'סירופ מייפל', 'סוכר חום מומס'] },
  { ingredient: 'ביצים', swaps: ['במבה שקדים (לאפייה)', 'רסק תפוחים', 'זרעי פשתן טחונים + מים'] },
  { ingredient: 'בשר בקר', swaps: ['הודו טחון', 'פרגית', 'תבשיל עדשים כבד (פרווה)'] },
  { ingredient: 'סלמון', swaps: ['לברק', 'טונה טרייה', 'דג לבן עשיר'] },
  { ingredient: 'קמח לחם', swaps: ['קמח כוסמין', 'תערובת ללא גלוטן ייעודית'] },
  { ingredient: 'יין אדום', swaps: ['מיץ ענבים + כף חומץ', 'ציר + רכז עגבניות'] },
  { ingredient: 'מיונז', swaps: ['טחינה מהולה', 'יוגורט פרווה / אבוקדו מעוך'] },
  { ingredient: 'סוכר', swaps: ['דבש', 'סילאן', 'סוכר דמררה'] },
]

export function findSubs(line: string): string[] {
  const hit = substitutions.find((s) => line.includes(s.ingredient))
  return hit?.swaps ?? []
}

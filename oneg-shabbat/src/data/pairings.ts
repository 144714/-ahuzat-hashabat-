/** הצעות לזיווג יין/משקה לפי מזהה מתכון או קטגוריה. */
export const wineByRecipe: Record<string, string> = {
  brisket: 'יין קברנה או מרלו יבש — טאנין שעומד מול הצלי',
  'roast-chicken': 'יין שרדונה מעושן קלות או רוזה יבש',
  'chicken-paprikash': 'יין אדום קליל או בירה כהה קרה',
  'meatballs-sauce': 'יין שולחן אדום פשוט וטוב',
  'salmon-honey-mustard': 'יין ריזלינג יבש או סוביניון בלאן',
  'gefilte-fish': 'יין לבן חצי־יבש וקר מאוד',
  'cholent-classic': 'יין אדום מלא גוף — או תה חזק אחרי',
  'chocolate-babka': 'יין קינוח / יין מתוק כהה / קפה שחור',
  'honey-cake': 'תה ברגמוט או מוסקט קל',
  'kiddush-wine': 'הכוס עצמה היא הזיווג',
}

export const wineByCategory: Record<string, string> = {
  meat: 'אדום בינוני־מלא',
  fish: 'לבן יבש וקריר',
  dessert: 'קינוח או תה מבושם',
  drinks: 'הגישו צונן ליד הקידוש',
  cholent: 'אדום כבד או משקה חם',
}

export function pairingFor(recipeId: string, category: string): string {
  return (
    wineByRecipe[recipeId] ??
    wineByCategory[category] ??
    'מים קרים יפים, לימונדה, או כוס יין לקידוש'
  )
}

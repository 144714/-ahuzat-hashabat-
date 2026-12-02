/** Soft wine / drink pairing hints by recipe id or category fallback. */
export const wineByRecipe: Record<string, string> = {
  brisket: 'קברנה / מרלו יבש — טאנין שעומד מול הצלי',
  'roast-chicken': 'שרדונה מעושן קלות או רוזה יבש',
  'chicken-paprikash': 'יין אדום קליל או בירה כהה קרה',
  'meatballs-sauce': 'יין שולחן אדום פשוט וטוב',
  'salmon-honey-mustard': 'ריזלינג יבש או סוביניון בלאן',
  'gefilte-fish': 'יין לבן חצי־יבש וקר מאוד',
  'cholent-classic': 'יין אדום מלא גוף — או תה חזק אחרי',
  'chocolate-babka': 'יין קינוח / פורט / קפה שחור',
  'honey-cake': 'תה ארל גריי או מוסקט קל',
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

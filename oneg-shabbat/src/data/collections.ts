export interface Collection {
  id: string
  title: string
  blurb: string
  mood: string
  recipeIds: string[]
}

export const collections: Collection[] = [
  {
    id: 'classic-ashkenazi',
    title: 'שולחן אשכנזי קלאסי',
    blurb: 'חלה, גפילטע, מרק עוף, צלי וקוגל — כמו אצל סבתא.',
    mood: 'מסורת חמה',
    recipeIds: [
      'challah-classic',
      'gefilte-fish',
      'chicken-soup',
      'brisket',
      'potato-kugel',
      'israeli-salad',
      'compote',
      'kiddush-wine',
    ],
  },
  {
    id: 'modern-friday',
    title: 'שישי מודרני ומבריק',
    blurb: 'סלמון בדבש, עוף עשבים, שעועית ירוקה ובאבקה.',
    mood: 'אלגנטי וקל',
    recipeIds: [
      'challah-honey',
      'salmon-honey-mustard',
      'lentil-soup',
      'roast-chicken',
      'green-beans-garlic',
      'israeli-salad',
      'chocolate-babka',
      'lemon-mint-drink',
    ],
  },
  {
    id: 'cholent-feast',
    title: 'סעודת חמין מלכותית',
    blurb: 'כל מה שצריך לצהריים ארוך וחם על הפלטה.',
    mood: 'שבת בבוקר',
    recipeIds: [
      'challah-classic',
      'chicken-soup',
      'cholent-classic',
      'jerusalem-kugel',
      'matbucha',
      'tzimmes',
      'honey-cake',
      'grape-juice-spritz',
    ],
  },
  {
    id: 'dairy-oneg',
    title: 'עונג חלבי',
    blurb: 'קוגל אטריות, רוגלך וקינוחים שמחכים ליד התה.',
    mood: 'מתוק ונעים',
    recipeIds: [
      'pita-shabbat',
      'vegetable-soup',
      'lokshen-kugel',
      'coleslaw-parve',
      'rice-pilaf',
      'rugelach',
      'compote',
      'lemon-mint-drink',
    ],
  },
  {
    id: 'quick-prep',
    title: 'שישי בלי לחץ',
    blurb: 'מתכונים מהירים יחסית כשהשעון רץ לדלקת נרות.',
    mood: 'יעיל',
    recipeIds: [
      'pita-shabbat',
      'salmon-honey-mustard',
      'lentil-soup',
      'chicken-paprikash',
      'israeli-salad',
      'green-beans-garlic',
      'compote',
      'grape-juice-spritz',
    ],
  },
  {
    id: 'hasidic-table',
    title: 'שולחן חסידי מלא',
    blurb: 'חלה, כבד, מרק, חמין, קוגל ירושלמי וטייגלך — שמחה כבדה ומתוקה.',
    mood: 'חסידי',
    recipeIds: [
      'challah-classic',
      'chopped-liver',
      'chicken-soup',
      'cholent-classic',
      'jerusalem-kugel',
      'matbucha',
      'teiglach',
      'kiddush-wine',
    ],
  },
  {
    id: 'motzei-sweet',
    title: 'מוצ״ש מתוק',
    blurb: 'אחרי הבדלה — תה, עוגה ורוגלך על השולחן הקטן.',
    mood: 'מוצאי שבת',
    recipeIds: [
      'honey-cake',
      'apple-cake',
      'rugelach',
      'ginger-tea',
      'compote',
      'chocolate-babka',
      'lemon-mint-drink',
      'pita-shabbat',
    ],
  },
]

export interface RitualStep {
  id: string
  title: string
  body: string
  action?: 'candles' | 'music' | 'kiddush' | 'hamotzi' | 'meal' | 'zemirot'
}

export const fridayNightFlow: RitualStep[] = [
  {
    id: 'prepare',
    title: 'רגע לפני',
    body: 'כיבוי רעש. הדלקת לב. השולחן מחכה — ואתם נכנסים לקודש.',
  },
  {
    id: 'candles',
    title: 'הדלקת נרות',
    body: 'שתי נרות (או יותר). ברכת הדלקת נר של שבת. האור נכנס לבית.',
    action: 'candles',
  },
  {
    id: 'shalom',
    title: 'שלום עליכם',
    body: 'מלאכי השרת מלווים. שרים לאט, בחיוך, בבית.',
    action: 'zemirot',
  },
  {
    id: 'kiddush',
    title: 'קידוש על היין',
    body: 'כוס מלאה. יום השישי… בורא פרי הגפן. לחיים.',
    action: 'kiddush',
  },
  {
    id: 'netilat',
    title: 'נטילת ידיים והמוציא',
    body: 'מים. דומיה. המוציא לחם מן הארץ. פרוסת חלה מלוחה.',
    action: 'hamotzi',
  },
  {
    id: 'fish',
    title: 'דגים ופתיחה',
    body: 'גפילטע או סלמון — המנה שפותחת את הסעודה בברכה.',
    action: 'meal',
  },
  {
    id: 'soup',
    title: 'מרק',
    body: 'כף ראשונה חמה. הזהב של השבת בקערה.',
    action: 'meal',
  },
  {
    id: 'main',
    title: 'עיקרית',
    body: 'עוף, צלי או קציצות — לב השולחן.',
    action: 'meal',
  },
  {
    id: 'sides',
    title: 'סלטים ותוספות',
    body: 'צבע, קראנץ׳ וריח — מה שמאזן את העושר.',
    action: 'meal',
  },
  {
    id: 'dessert',
    title: 'קינוח וזמירות',
    body: 'מתיקות, תה, ושיר נוסף. השבת לא ממהרת.',
    action: 'zemirot',
  },
  {
    id: 'birkat',
    title: 'ברכת המזון',
    body: 'סגירת המעגל בהודאה. שבת שלום מכל הלב.',
  },
]

export const tableSeats = [
  { id: 'challah', label: 'חלה', angle: -20 },
  { id: 'wine', label: 'יין', angle: 20 },
  { id: 'fish', label: 'דג', angle: 55 },
  { id: 'soup', label: 'מרק', angle: 90 },
  { id: 'main', label: 'עיקרית', angle: 140 },
  { id: 'salad', label: 'סלט', angle: 180 },
  { id: 'side', label: 'תוספת', angle: 220 },
  { id: 'dessert', label: 'קינוח', angle: 270 },
  { id: 'drink', label: 'משקה', angle: 320 },
] as const

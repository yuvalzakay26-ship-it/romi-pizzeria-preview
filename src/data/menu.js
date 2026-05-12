// All data verified against pizza-romi-real-data.md (cross-validated Mishlohim + PLWeb, 2026-05-11)

export const pizzas = [
  { id: 'slice-plain', section: 'flagship', name: 'משולש פיצה רגיל', price: 11, desc: 'משולש קלאסי מהאבן', image: '/images/pizza/triangle-plain.png', imageWebp: '/images/pizza/triangle-plain.webp', imageThumb: '/images/pizza/triangle-plain-thumb.webp', imageAlt: 'משולש פיצה רגיל אפוי על אבן' },
  { id: 'slice-std', section: 'flagship', name: 'משולש פיצה עם תוספת', price: 12, desc: 'תוספת רגילה לבחירתך', image: '/images/pizza/triangle-toppings.png', imageWebp: '/images/pizza/triangle-toppings.webp', imageThumb: '/images/pizza/triangle-toppings-thumb.webp', imageAlt: 'משולש פיצה עם תוספת רגילה' },
  { id: 'slice-premium', section: 'flagship', name: 'משולש עם תוספות מיוחדות', price: 13, desc: 'תוספות פרימיום', image: '/images/pizza/triangle-special.png', imageWebp: '/images/pizza/triangle-special.webp', imageThumb: '/images/pizza/triangle-special-thumb.webp', imageAlt: 'משולש פיצה עם תוספות מיוחדות' },
  { id: 'slice-tropit', section: 'classic', name: 'משולש + טרופית', price: 10, desc: 'הקומבו של הילדים' },
  { id: 'slice-toppings-tropit', section: 'classic', name: 'משולש תוספות + טרופית', price: 10, desc: 'גם עם תוספת — באותו מחיר' },
  { id: 'personal-plain', section: 'classic', name: 'פיצה אישית', price: 32, desc: 'גודל אישי, מאפה ביתי' },
  { id: 'personal-std', section: 'classic', name: 'פיצה אישית עם תוספות', price: 36, desc: 'תוספת רגילה' },
  { id: 'personal-premium', section: 'classic', name: 'אישית עם תוספות מיוחדות', price: 40, desc: 'תוספות פרימיום' },
  { id: 'family-plain', section: 'flagship', name: 'פיצה משפחתית', price: 74, desc: 'בדיוק במידה למשלוח חינם', image: '/images/pizza/family-plain.png', imageWebp: '/images/pizza/family-plain.webp', imageThumb: '/images/pizza/family-plain-thumb.webp', imageAlt: 'פיצה משפחתית רגילה אפויה על אבן' },
  { id: 'family-toppings', section: 'flagship', name: 'משפחתית עם תוספות', price: 82, desc: 'בחירת תוספת', image: '/images/pizza/family-toppings.png', imageWebp: '/images/pizza/family-toppings.webp', imageThumb: '/images/pizza/family-toppings-thumb.webp', imageAlt: 'פיצה משפחתית עם תוספות' },
  { id: 'family-tray', section: 'flagship', name: 'מגש משפחתי', price: 76, desc: 'הכי פופולרי — כולל בחירת תוספת', popular: true, image: '/images/pizza/family-tray.png', imageWebp: '/images/pizza/family-tray.webp', imageThumb: '/images/pizza/family-tray-thumb.webp', imageAlt: 'מגש פיצה משפחתי אפוי על אבן' },
];

export const pastries = [
  { id: 'kadeh', section: 'featured', name: 'מאפה קאדה', price: 22, desc: 'מאפה תימני מהאבן — מסורת אמיתית', popular: true, image: '/images/pastry/kadeh.png', imageWebp: '/images/pastry/kadeh.webp', imageThumb: '/images/pastry/kadeh-thumb.webp', imageAlt: 'מאפה קאדה תימני אפוי' },
  { id: 'malawach', section: 'featured', name: 'פיצה מלאווח', price: 22, desc: 'בצק מלאווח עם רוטב וגבינה — חתימת הבית', image: '/images/pastry/malawach.png', imageWebp: '/images/pastry/malawach.webp', imageThumb: '/images/pastry/malawach-thumb.webp', imageAlt: 'פיצה מלאווח עם רוטב וגבינה' },
  { id: 'garlic-bread', section: 'featured', name: 'לחם שום של רומי', price: 12, desc: 'הסיגנייצ׳ר שלנו — חוזר ברגע שיש', outOfStock: true, image: '/images/pastry/garlic-bread.png', imageWebp: '/images/pastry/garlic-bread.webp', imageThumb: '/images/pastry/garlic-bread-thumb.webp', imageAlt: 'לחם שום של פיצה רומי' },
  { id: 'kadeh-toppings', section: 'variants', name: 'מאפה קאדה עם תוספות', price: 25, desc: 'קאדה עם תוספת לבחירתך', popular: true },
  { id: 'malawach-toppings', section: 'variants', name: 'פיצה מלאווח עם תוספות', price: 25, desc: 'מלאווח עם תוספת' },
];

export const drinks = {
  large: {
    label: 'בקבוקים גדולים',
    priceLabel: '₪12',
    price: 12,
    items: [
      { id: 'cola-l', name: 'קוקה קולה' },
      { id: 'cola-zero-l', name: 'קולה זירו' },
      { id: 'nestea-l', name: 'נסטי' },
      { id: 'grape-l', name: 'מיץ ענבים' },
      { id: 'orange-l', name: 'מיץ תפוזים' },
      { id: 'soda-l', name: 'סודה' },
      { id: 'soda-lemon-l', name: 'סודה לימון' },
      { id: 'sprite-l', name: 'ספרייט' },
      { id: 'sprite-diet-l', name: 'דיאט ספרייט' },
      { id: 'rc-l', name: 'RC דיאט' },
      { id: 'water-l', name: 'מים' },
    ],
  },
  small: {
    label: 'בקבוקים קטנים',
    priceLabel: '₪10',
    price: 10,
    items: [
      { id: 'nestea-s', name: 'נסטי' },
      { id: 'cola-s', name: 'קוקה קולה' },
      { id: 'zero-s', name: 'קולה זירו' },
      { id: 'soda-s', name: 'סודה' },
      { id: 'water-s', name: 'מים' },
    ],
  },
  cans: {
    label: 'פחיות',
    priceLabel: '₪10',
    price: 10,
    items: [
      { id: 'sprite-c', name: 'ספרייט' },
      { id: 'cola-c', name: 'קוקה קולה' },
      { id: 'zero-c', name: 'קולה זירו' },
      { id: 'fanta-c', name: 'פנטה' },
      { id: 'strawberry-banana-c', name: 'תות בננה' },
    ],
  },
};

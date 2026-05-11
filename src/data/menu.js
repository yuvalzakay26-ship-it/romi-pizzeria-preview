// All data verified against pizza-romi-real-data.md (cross-validated Mishlohim + PLWeb, 2026-05-11)

export const pizzas = [
  { id: 'slice-plain', name: 'משולש פיצה רגיל', price: 11, desc: 'משולש קלאסי מהאבן' },
  { id: 'slice-std', name: 'משולש פיצה עם תוספת', price: 12, desc: 'תוספת רגילה לבחירתך' },
  { id: 'slice-premium', name: 'משולש עם תוספות מיוחדות', price: 13, desc: 'תוספות פרימיום' },
  { id: 'slice-tropit', name: 'משולש + טרופית', price: 10, desc: 'הקומבו של הילדים' },
  { id: 'slice-toppings-tropit', name: 'משולש תוספות + טרופית', price: 10, desc: 'גם עם תוספת — באותו מחיר' },
  { id: 'personal-plain', name: 'פיצה אישית', price: 32, desc: 'גודל אישי, מאפה ביתי' },
  { id: 'personal-std', name: 'פיצה אישית עם תוספות', price: 36, desc: 'תוספת רגילה' },
  { id: 'personal-premium', name: 'אישית עם תוספות מיוחדות', price: 40, desc: 'תוספות פרימיום' },
  { id: 'family-plain', name: 'פיצה משפחתית', price: 74, desc: 'בדיוק במידה למשלוח חינם' },
  { id: 'family-toppings', name: 'משפחתית עם תוספות', price: 82, desc: 'בחירת תוספת' },
  { id: 'family-tray', name: 'מגש משפחתי', price: 76, desc: 'הכי פופולרי — כולל בחירת תוספת', popular: true },
];

export const pastries = [
  { id: 'kadeh', name: 'מאפה קאדה', price: 22, desc: 'מאפה תימני מהאבן — מסורת אמיתית', popular: true, image: '/images/kadeh.png', imageWebp: '/images/kadeh-thumb.webp', imageAlt: 'מאפה קאדה תימני זהוב עם גרגרי קצח' },
  { id: 'kadeh-toppings', name: 'מאפה קאדה עם תוספות', price: 25, desc: 'קאדה עם תוספת לבחירתך', popular: true, image: '/images/kadeh.png', imageWebp: '/images/kadeh-thumb.webp', imageAlt: 'מאפה קאדה תימני עם תוספות' },
  { id: 'malawach', name: 'פיצה מלאווח', price: 22, desc: 'בצק מלאווח עם רוטב וגבינה — חתימת הבית', image: '/images/malawach.jpg', imageWebp: '/images/malawach-thumb.webp', imageAlt: 'פיצה מלאווח עם גבינה ועגבניות' },
  { id: 'malawach-toppings', name: 'פיצה מלאווח עם תוספות', price: 25, desc: 'מלאווח עם תוספת', image: '/images/malawach.jpg', imageWebp: '/images/malawach-thumb.webp', imageAlt: 'פיצה מלאווח עם תוספות' },
  { id: 'garlic-bread', name: 'לחם שום של רומי', price: 12, desc: 'הסיגנייצ׳ר שלנו — חוזר ברגע שיש', outOfStock: true, image: '/images/garlic-bread.jpg', imageWebp: '/images/garlic-bread-thumb.webp', imageAlt: 'לחם שום עם גבינה נמסה' },
];

export const drinks = {
  large: {
    label: 'בקבוקים גדולים',
    priceLabel: '₪12',
    price: 12,
    items: [
      { id: 'cola-l', name: 'קוקה קולה', image: '/images/Large-bottle-of-cola.jpg', imageWebp: '/images/Large-bottle-of-cola-thumb.webp' },
      { id: 'cola-zero-l', name: 'קולה זירו', image: '/images/Large-bottle-of-Cola-Zero.jpg', imageWebp: '/images/Large-bottle-of-Cola-Zero-thumb.webp' },
      { id: 'nestea-l', name: 'נסטי', image: '/images/Large-Nestle-bottle.png', imageWebp: '/images/Large-Nestle-bottle-thumb.webp' },
      { id: 'grape-l', name: 'מיץ ענבים', image: '/images/Large-bottle-of-grapes.png', imageWebp: '/images/Large-bottle-of-grapes-thumb.webp' },
      { id: 'orange-l', name: 'מיץ תפוזים', image: '/images/Large-bottle-of-orange-juice.jpg', imageWebp: '/images/Large-bottle-of-orange-juice-thumb.webp' },
      { id: 'soda-l', name: 'סודה', image: '/images/Large-soda-bottle.jpg', imageWebp: '/images/Large-soda-bottle-thumb.webp' },
      { id: 'soda-lemon-l', name: 'סודה לימון', image: '/images/Large-bottle-of-lemon-soda.jpg', imageWebp: '/images/Large-bottle-of-lemon-soda-thumb.webp' },
      { id: 'sprite-l', name: 'ספרייט', image: '/images/Large-Sprite-bottle.png', imageWebp: '/images/Large-Sprite-bottle-thumb.webp' },
      { id: 'sprite-diet-l', name: 'דיאט ספרייט', image: '/images/sprite-zero.avif' },
      { id: 'rc-l', name: 'RC דיאט', image: '/images/rc.jpg', imageWebp: '/images/rc-thumb.webp' },
      { id: 'water-l', name: 'מים', image: '/images/water.jpg', imageWebp: '/images/water-thumb.webp' },
    ],
  },
  small: {
    label: 'בקבוקים קטנים',
    priceLabel: '₪10',
    price: 10,
    items: [
      { id: 'nestea-s', name: 'נסטי', image: '/images/nestea.jpg', imageWebp: '/images/nestea-thumb.webp' },
      { id: 'cola-s', name: 'קוקה קולה', image: '/images/cola.jpg', imageWebp: '/images/cola-thumb.webp' },
      { id: 'zero-s', name: 'קולה זירו', image: '/images/cola-zero.jpg', imageWebp: '/images/cola-zero-thumb.webp' },
      { id: 'soda-s', name: 'סודה', image: '/images/soda.png', imageWebp: '/images/soda-thumb.webp' },
      { id: 'water-s', name: 'מים', image: '/images/water.jpg', imageWebp: '/images/water-thumb.webp' },
    ],
  },
  cans: {
    label: 'פחיות',
    priceLabel: '₪10',
    price: 10,
    items: [
      { id: 'sprite-c', name: 'ספרייט', image: '/images/sprite.png', imageWebp: '/images/sprite-thumb.webp' },
      { id: 'cola-c', name: 'קוקה קולה', image: '/images/cola.jpg', imageWebp: '/images/cola-thumb.webp' },
      { id: 'zero-c', name: 'קולה זירו', image: '/images/cola-zero.jpg', imageWebp: '/images/cola-zero-thumb.webp' },
      { id: 'fanta-c', name: 'פנטה', image: '/images/fanta.png', imageWebp: '/images/fanta-thumb.webp' },
      { id: 'strawberry-banana-c', name: 'תות בננה', image: '/images/strawberry-banana.png', imageWebp: '/images/strawberry-banana-thumb.webp' },
    ],
  },
};
